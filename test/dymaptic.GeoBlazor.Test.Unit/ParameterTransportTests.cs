using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Settings;
using Microsoft.JSInterop;
using System.Collections.Immutable;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers how one object parameter crosses from .NET to JavaScript. A small parameter goes as JSON text or
///     as its protobuf bytes in the call itself; a parameter over the threshold keeps the stream reference it
///     always had, so a payload of any size still works. Blazor Server used to stream every object parameter,
///     which cost about 0.8 ms per parameter for the stream alone.
/// </summary>
/// <remarks>
///     The threshold is process-wide and the hosting mode is a static on <see cref="BlazorEnvironment" />, so
///     this class sets both and restores them, and does not run beside tests that read them.
/// </remarks>
[TestClass]
[DoNotParallelize]
public sealed class ParameterTransportTests
{
    [TestInitialize]
    public async Task UseTheShippedThresholdInServerMode()
    {
        await ProcessWideSettingsGate.EnterAsync(nameof(ParameterTransportTests));

        _originalIsServer = s_isServerField.GetValue(null);
        _originalContractTypes = JsSyncManager.ProtoContractTypes;
        JsSyncManager.ProtoContractTypes = GeoBlazorSerializationData.ProtoContractTypes;
        JsSyncManager.ServerTextReturnThreshold = JsSyncManager.ShippedServerTextReturnThreshold;
    }

    [TestCleanup]
    public void RestoreSharedState()
    {
        s_isServerField.SetValue(null, _originalIsServer);
        JsSyncManager.ProtoContractTypes = _originalContractTypes;
        JsSyncManager.ServerTextReturnThreshold = JsSyncManager.ShippedServerTextReturnThreshold;
        ProcessWideSettingsGate.Exit();
    }

    [TestMethod]
    public void AParameterStreamsOnlyInServerAndOnlyOverTheThreshold()
    {
        const long threshold = 16 * 1024;

        Assert.IsFalse(JsSyncManager.ShouldStreamParameter(threshold, isServer: false, threshold),
            "WebAssembly and Hybrid send every parameter in the call, so no length may stream there.");
        Assert.IsFalse(JsSyncManager.ShouldStreamParameter(threshold, isServer: true, threshold),
            "A parameter exactly at the threshold still fits in the call.");
        Assert.IsTrue(JsSyncManager.ShouldStreamParameter(threshold + 1, isServer: true, threshold),
            "A Server parameter over the threshold must keep the stream transport.");
    }

    [TestMethod]
    public void AZeroThresholdStreamsEveryServerParameter()
    {
        Assert.IsTrue(JsSyncManager.ShouldStreamParameter(0, isServer: true, threshold: 0),
            "A host that streams every return streams every parameter too.");
        Assert.IsTrue(JsSyncManager.ShouldStreamParameter(64, isServer: true, threshold: 0));
        Assert.IsFalse(JsSyncManager.ShouldStreamParameter(64, isServer: false, threshold: 0),
            "Outside Server the threshold does not apply at all.");
    }

    [TestMethod]
    public async Task ASmallServerJSONParameterCrossesAsText()
    {
        ParameterPayload payload = new("layer-1", 1.5);

        object? value = await SendAsync(typeof(ParameterPayload), payload, isServer: true);

        string? json = value as string;

        Assert.IsNotNull(json,
            "A Server JSON parameter under the threshold must cross as text instead of a stream reference.");

        StringAssert.Contains(json, "\"name\":\"layer-1\"",
            "The text must be GeoBlazor's own serialization of the parameter.");
    }

    [TestMethod]
    public async Task ALargeServerJSONParameterCrossesAsAStream()
    {
        ParameterPayload payload = new(new string('x', 20_000), 1.5);

        object? value = await SendAsync(typeof(ParameterPayload), payload, isServer: true);

        Assert.IsInstanceOfType<DotNetStreamReference>(value,
            "A Server JSON parameter over the threshold must keep the stream transport.");

        using DotNetStreamReference reference = (DotNetStreamReference)value!;

        Assert.IsGreaterThan(JsSyncManager.ShippedServerTextReturnThreshold, reference.Stream.Length,
            "The stream must carry the payload the text branch would have carried.");
    }

    [TestMethod]
    public async Task ASmallServerProtobufParameterCrossesAsBytes()
    {
        object? value = await SendAsync(typeof(SpatialReference), new SpatialReference(102100), isServer: true);

        Assert.IsInstanceOfType<byte[]>(value,
            "A Server protobuf parameter under the threshold must cross as a byte array, not a stream.");
        Assert.IsNotEmpty((byte[])value!, "The protobuf payload must not be empty.");
    }

    [TestMethod]
    public async Task ASmallServerAttributeDictionaryCrossesAsBytes()
    {
        AttributesDictionary attributes = new(new Dictionary<string, object?> { ["name"] = "value" });

        object? value = await SendAsync(typeof(AttributesDictionary), attributes, isServer: true);

        Assert.IsInstanceOfType<byte[]>(value,
            "An attributes dictionary under the threshold must cross as a byte array, not a stream.");
    }

    [TestMethod]
    public async Task AWebAssemblyParameterAlwaysCrossesInTheCall()
    {
        ParameterPayload payload = new(new string('x', 20_000), 1.5);

        object? value = await SendAsync(typeof(ParameterPayload), payload, isServer: false);

        Assert.IsInstanceOfType<string>(value,
            "WebAssembly and Hybrid must keep sending the parameter as text in the call.");
    }

    /// <summary>
    ///     Sends one parameter as a generated void method would, with a method record published for the declared
    ///     type so the call takes the generated-metadata path instead of inferring a record from the value.
    /// </summary>
    private static async Task<object?> SendAsync(Type parameterType, object parameter, bool isServer)
    {
        s_isServerField.SetValue(null, isServer);
        AssertSettingsThisTestOwns(isServer);
        PublishMethodRecord(parameterType);

        RecordingJsObjectReference js = new();
        await js.InvokeVoidJsMethod(MethodName, ClassName, CancellationToken.None, parameter);

        return js.LastSerializedValue();
    }

    /// <summary>
    ///     Fails with the ambient value named when a process-wide setting has drifted since this test set it.
    ///     The transport branch is a function of these two values alone, so a drift reads as a regression in
    ///     the wrong direction; naming the value makes the drift the failure instead.
    /// </summary>
    private static void AssertSettingsThisTestOwns(bool expectedServer)
    {
        Assert.AreEqual(expectedServer, BlazorEnvironment.IsServer,
            "BlazorEnvironment.IsServer changed after this test set it, so the transport being asserted is not "
            + "the one under test.");
        Assert.AreEqual(JsSyncManager.ShippedServerTextReturnThreshold,
            JsSyncManager.ServerTextReturnThreshold,
            "JsSyncManager.ServerTextReturnThreshold changed after this test set it; another test is writing a "
            + "process-wide setting without taking ProcessWideSettingsGate.");
    }

    private static void PublishMethodRecord(Type parameterType)
    {
        s_publishMethodRecords.Invoke(null,
        [
            ClassName,
            ImmutableArray.Create(new SerializableMethodRecord(MethodName,
                [new SerializableParameterRecord(parameterType, true, null, false)], null))
        ]);
    }

    private const string ClassName = "ParameterTransportTestsComponent";
    private const string MethodName = "doThing";

    private static readonly System.Reflection.FieldInfo s_isServerField = typeof(BlazorEnvironment)
        .GetField("<IsServer>k__BackingField", BindingFlags.NonPublic | BindingFlags.Static)!;

    private static readonly MethodInfo s_publishMethodRecords = typeof(JsSyncManager)
        .GetMethod("PublishMethodRecords", BindingFlags.NonPublic | BindingFlags.Static)!;

    private object? _originalIsServer;
    private Dictionary<Type, Type> _originalContractTypes = [];

    /// <summary>
    ///     A JSON-shaped parameter whose only job is to be small or large on demand.
    /// </summary>
    private sealed record ParameterPayload(string Name, double Value);

    /// <summary>
    ///     Records the interop call a serialized void method makes, so a test can inspect the value that crossed.
    /// </summary>
    private sealed class RecordingJsObjectReference : IJSObjectReference
    {
        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            _calls.Add((identifier, args));

            return ValueTask.FromResult(default(TValue)!);
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            _calls.Add((identifier, args));

            return ValueTask.FromResult(default(TValue)!);
        }

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }

        /// <summary>
        ///     The value of the last parameter the serialized void call carried. The argument list is the method
        ///     name, the hosting mode, then a type key and a value per parameter.
        /// </summary>
        public object? LastSerializedValue()
        {
            (string Identifier, object?[]? Args) call = _calls.Last(c => c.Identifier == SerializedVoidCall);

            return call.Args?[^1];
        }

        private const string SerializedVoidCall = "invokeVoidSerializedMethod";

        private readonly List<(string Identifier, object?[]? Args)> _calls = [];
    }
}
