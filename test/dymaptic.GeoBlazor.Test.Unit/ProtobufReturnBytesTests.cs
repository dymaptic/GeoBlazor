using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Settings;
using Microsoft.JSInterop;
using ProtoBuf;
using System.Collections.Immutable;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers how a protobuf method return crosses to .NET. A payload that fits under the threshold as base64
///     text arrives in the call itself, which saves the stream's fixed cost — about 2 ms per call in Blazor
///     Server for a hundred graphics; a larger one keeps the stream, so a payload of any size still works.
/// </summary>
/// <remarks>
///     The threshold is process-wide here as it is for JSON returns, so this class sets it, and the hosting mode
///     and protobuf maps, and restores all of them.
/// </remarks>
[TestClass]
[DoNotParallelize]
public sealed class ProtobufReturnBytesTests
{
    [TestInitialize]
    public async Task UseShippedSettingsAndTheGeneratedMaps()
    {
        await ProcessWideSettingsGate.EnterAsync(nameof(ProtobufReturnBytesTests));

        _originalIsServer = s_isServerField.GetValue(null);
        _originalContractTypes = JsSyncManager.ProtoContractTypes;
        _originalCollectionTypes = JsSyncManager.ProtoCollectionTypes;

        JsSyncManager.ProtoContractTypes = GeoBlazorSerializationData.ProtoContractTypes;
        JsSyncManager.ProtoCollectionTypes = GeoBlazorSerializationData.ProtoCollectionTypes;
        JsSyncManager.ServerTextReturnThreshold = JsSyncManager.ShippedServerTextReturnThreshold;
        s_isServerField.SetValue(null, true);
        PublishMethodRecord();
    }

    [TestCleanup]
    public void RestoreSharedState()
    {
        s_isServerField.SetValue(null, _originalIsServer);
        JsSyncManager.ProtoContractTypes = _originalContractTypes;
        JsSyncManager.ProtoCollectionTypes = _originalCollectionTypes;
        JsSyncManager.ServerTextReturnThreshold = JsSyncManager.ShippedServerTextReturnThreshold;
        ProcessWideSettingsGate.Exit();
    }

    [TestMethod]
    public async Task ASmallProtobufReturnCrossesAsBase64Bytes()
    {
        BinaryAnswerJsObjectReference js = new(new SerializedBinaryReturn(
            Convert.ToBase64String(PointRecordBytes()), null));

        Point point = await js.InvokeJsMethod<Point>(MethodName, ClassName, null, CancellationToken.None, []);

        Assert.AreEqual(42.5, point.Longitude!.Value,
            "The payload that arrived as base64 must deserialize through the same reader as a streamed one.");
        Assert.AreEqual(-11.25, point.Latitude!.Value);
        Assert.AreEqual(JsSyncManager.GetTextReturnThreshold(JsSyncManager.ShippedDefaultMaxPayloadSize, true),
            js.LastArguments?[4],
            "The call must carry the mode's threshold, so JavaScript can decide base64 against the stream.");
    }

    [TestMethod]
    public async Task AProtobufReturnOverTheThresholdCrossesAsAStream()
    {
        BinaryAnswerJsObjectReference js = new(new SerializedBinaryReturn(null,
            new PayloadStreamReference(PointRecordBytes())));

        Point point = await js.InvokeJsMethod<Point>(MethodName, ClassName, null, CancellationToken.None, []);

        Assert.AreEqual(42.5, point.Longitude!.Value,
            "A stream JavaScript chose because the payload was over the threshold must still read.");
    }

    [TestMethod]
    public async Task AZeroThresholdStreamsEveryProtobufReturn()
    {
        JsSyncManager.ServerTextReturnThreshold = 0;

        BinaryAnswerJsObjectReference js = new(new SerializedBinaryReturn(null,
            new PayloadStreamReference(PointRecordBytes())));

        Point point = await js.InvokeJsMethod<Point>(MethodName, ClassName, null, CancellationToken.None, []);

        Assert.AreEqual(42.5, point.Longitude!.Value);
        Assert.AreEqual(0L, js.LastArguments?[4],
            "A host that streams every return must hand JavaScript a threshold of zero.");
    }

    [TestMethod]
    public async Task AnEmptyAnswerReadsAsNoReturn()
    {
        BinaryAnswerJsObjectReference js = new(null);

        Point? point = await js.InvokeJsMethod<Point>(MethodName, ClassName, null, CancellationToken.None, []);

        Assert.IsNull(point, "An answer carrying neither bytes nor a stream is no return at all.");
    }

    [TestMethod]
    public async Task Base64BytesOverThePayloadLimitAreRejected()
    {
        const long limit = 8;

        BinaryAnswerJsObjectReference js = new(new SerializedBinaryReturn(
            Convert.ToBase64String(PointRecordBytes()), null));

        ArgumentOutOfRangeException exception = await Assert.ThrowsExactlyAsync<ArgumentOutOfRangeException>(
            () => js.InvokeJsMethod<Point>(MethodName, ClassName, limit, CancellationToken.None, []));

        StringAssert.Contains(exception.Message, $"exceeds the maximum payload size of {limit} bytes",
            "The decoded payload must be checked against the call's limit, exactly as a stream is.");
    }

    /// <summary>
    ///     Publishes the method record the call needs, so the return takes the protobuf routing path instead of
    ///     being inferred from the value.
    /// </summary>
    private static void PublishMethodRecord()
    {
        s_publishMethodRecords.Invoke(null,
        [
            ClassName,
            ImmutableArray.Create(new SerializableMethodRecord(MethodName, [],
                new SerializableParameterRecord(typeof(Point), false, null, false)))
        ]);
    }

    private static byte[] PointRecordBytes()
    {
        GeometrySerializationRecord record = new("point-id", "point", null, null)
        {
            Longitude = 42.5,
            Latitude = -11.25
        };

        using MemoryStream stream = new();
        Serializer.Serialize(stream, record);

        return stream.ToArray();
    }

    private const string ClassName = "ProtobufReturnBytesTestsComponent";
    private const string MethodName = "GetPoint";

    private static readonly System.Reflection.FieldInfo s_isServerField = typeof(BlazorEnvironment)
        .GetField("<IsServer>k__BackingField", BindingFlags.NonPublic | BindingFlags.Static)!;

    private static readonly MethodInfo s_publishMethodRecords = typeof(JsSyncManager)
        .GetMethod("PublishMethodRecords", BindingFlags.NonPublic | BindingFlags.Static)!;

    private object? _originalIsServer;
    private Dictionary<Type, Type> _originalContractTypes = [];
    private Dictionary<Type, Type> _originalCollectionTypes = [];

    /// <summary>
    ///     Answers the serialized method call with a fixed binary envelope and keeps the arguments it was
    ///     called with, so a test can see the threshold JavaScript was handed.
    /// </summary>
    private sealed class BinaryAnswerJsObjectReference : IJSObjectReference
    {
        public BinaryAnswerJsObjectReference(object? answer)
        {
            _answer = answer;
        }

        public object?[]? LastArguments { get; private set; }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            throw new InvalidOperationException(
                $"The stream-free interop call '{identifier}' was used; a protobuf return must use the streamed call.");
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            Assert.AreEqual(SerializedMethodCall, identifier);
            LastArguments = args;

            return ValueTask.FromResult((TValue)_answer!);
        }

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }

        private const string SerializedMethodCall = "invokeSerializedMethod";

        private readonly object? _answer;
    }

    /// <summary>
    ///     A JavaScript data stream over a fixed payload, the shape the stream branch of the envelope carries.
    /// </summary>
    private sealed class PayloadStreamReference(byte[] payload) : IJSStreamReference
    {
        public long Length => payload.Length;

        public ValueTask<Stream> OpenReadStreamAsync(long maxAllowedSize = 512_000,
            CancellationToken cancellationToken = default)
        {
            return ValueTask.FromResult<Stream>(new MemoryStream(payload, writable: false));
        }

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }
    }
}
