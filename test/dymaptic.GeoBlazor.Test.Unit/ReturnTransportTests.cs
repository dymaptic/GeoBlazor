using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;
using Microsoft.JSInterop.Implementation;
using Microsoft.JSInterop.Infrastructure;
using NSubstitute;
using System.Reflection;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers how <see cref="JsSyncManager.InvokeJsMethod{T}" /> brings a JavaScript return back: which transport
///     a return takes, the size threshold JavaScript is handed per hosting mode, and how the single-call text
///     answer is read.
/// </summary>
/// <remarks>
///     A streamed return cost a fixed ~5 ms per call in WebAssembly and ~3 ms in Server, against ~0.1 ms and ~1 ms
///     for the text, so JSON returns take the text path and JavaScript streams only above the threshold.
/// </remarks>
[TestClass]
public class ReturnTransportTests
{
    [TestMethod]
    public void JSONReturnsTakeTheTextPath()
    {
        Assert.AreEqual(ReturnTransport.Text, Route(false, typeof(double)));
        Assert.AreEqual(ReturnTransport.Text, Route(false, typeof(Slide)));
        Assert.AreEqual(ReturnTransport.Text, Route(false, null));
    }

    [TestMethod]
    public void ProtobufReturnsKeepTheirStream()
    {
        Assert.AreEqual(ReturnTransport.Stream, Route(true, typeof(Graphic)));
    }

    [TestMethod]
    public void StreamReturnsKeepTheirStream()
    {
        Assert.AreEqual(ReturnTransport.Stream, Route(false, typeof(Stream)));
        Assert.AreEqual(ReturnTransport.Stream, Route(false, typeof(MemoryStream)));
    }

    /// <summary>
    ///     A threshold of zero is how a Server host opts back into streaming every return, so a JSON return then
    ///     takes the stream path directly instead of asking JavaScript to decide.
    /// </summary>
    [TestMethod]
    public void AZeroThresholdStreamsJSONReturns()
    {
        Assert.AreEqual(ReturnTransport.Stream, JsSyncManager.SelectReturnTransport(false, typeof(double), 0));
    }

    [TestMethod]
    public void ServerThresholdStaysWellUnderTheDefaultSignalRMessageLimit()
    {
        // SignalR's default MaximumReceiveMessageSize is 32 KB; the message envelope needs headroom on top.
        const long defaultSignalRLimit = 32 * 1024;

        Assert.AreEqual(JsSyncManager.ShippedServerTextReturnThreshold,
            JsSyncManager.GetTextReturnThreshold(JsSyncManager.ShippedDefaultMaxPayloadSize, true));
        Assert.IsLessThanOrEqualTo(defaultSignalRLimit / 2, JsSyncManager.ShippedServerTextReturnThreshold);
    }

    [TestMethod]
    public void WebAssemblyAndHybridUseTheLargerThreshold()
    {
        Assert.AreEqual(JsSyncManager.TextReturnThreshold,
            JsSyncManager.GetTextReturnThreshold(JsSyncManager.ShippedDefaultMaxPayloadSize, false));
        Assert.IsGreaterThan(JsSyncManager.ShippedServerTextReturnThreshold, JsSyncManager.TextReturnThreshold);
    }

    [TestMethod]
    public void ASmallerPayloadLimitLowersTheThresholdSoOversizedPayloadsStream()
    {
        Assert.AreEqual(1000, JsSyncManager.GetTextReturnThreshold(1000, false));
        Assert.AreEqual(1000, JsSyncManager.GetTextReturnThreshold(1000, true));
    }

    /// <summary>
    ///     PrintFormat's "all" only parses with GeoBlazor's options; Blazor's default options throw on it. This is
    ///     the WebAssembly regression the stream once fixed, pinned on the text path.
    /// </summary>
    [TestMethod]
    public async Task TextIsReadWithGeoBlazorOptions()
    {
        Assert.ThrowsExactly<JsonException>(() => JsonSerializer.Deserialize<IReadOnlyList<PrintFormat>>("\"all\""));

        IReadOnlyList<PrintFormat>? formats = await JsSyncManager.ReadSerializedReturn<IReadOnlyList<PrintFormat>>(
            new SerializedReturn("all", null), Substitute.For<IJSObjectReference>(),
            JsSyncManager.ShippedDefaultMaxPayloadSize, CancellationToken.None);

        CollectionAssert.AreEqual(new[] { PrintFormat.All }, formats?.ToArray());
    }

    [TestMethod]
    public async Task TextSentinelsReadAsNullAndEmpty()
    {
        IJSObjectReference js = Substitute.For<IJSObjectReference>();

        Assert.IsNull(await JsSyncManager.ReadSerializedReturn<string>(new SerializedReturn("null", null), js,
            JsSyncManager.ShippedDefaultMaxPayloadSize, CancellationToken.None));
        Assert.AreEqual(string.Empty, await JsSyncManager.ReadSerializedReturn<string>(
            new SerializedReturn("empty-string", null), js, JsSyncManager.ShippedDefaultMaxPayloadSize,
            CancellationToken.None));
        Assert.IsNull(await JsSyncManager.ReadSerializedReturn<double?>(null, js,
            JsSyncManager.ShippedDefaultMaxPayloadSize, CancellationToken.None));
    }

    [TestMethod]
    public async Task AStreamAnswerIsReadFromTheStream()
    {
        double? value = await JsSyncManager.ReadSerializedReturn<double?>(
            new SerializedReturn(null, JSStreamReferenceFactory.Create("12.5")), Substitute.For<IJSObjectReference>(),
            JsSyncManager.ShippedDefaultMaxPayloadSize, CancellationToken.None);

        Assert.AreEqual(12.5, value);
    }

    [TestMethod]
    public async Task TextOverThePayloadLimitIsRejected()
    {
        ArgumentOutOfRangeException exception = await Assert.ThrowsExactlyAsync<ArgumentOutOfRangeException>(
            () => JsSyncManager.ReadSerializedReturn<string>(new SerializedReturn(new string('x', 100), null),
                Substitute.For<IJSObjectReference>(), 10, CancellationToken.None));

        StringAssert.Contains(exception.Message, "exceeds the maximum payload size of 10 bytes");
    }

    /// <summary>
    ///     The text path reads its runtime from the object reference by reflection, so a renamed private field in
    ///     Microsoft.JSInterop must fail here rather than silently drop the element reference converter.
    /// </summary>
    [TestMethod]
    public void ARealObjectReferenceGetsItsRuntimeOptions()
    {
        BareJSRuntime runtime = new();
        var reference = (JSObjectReference)Activator.CreateInstance(typeof(JSObjectReference),
            BindingFlags.Instance | BindingFlags.NonPublic, binder: null, args: [runtime, 7L], culture: null)!;

        Assert.AreSame(IJSStreamReferenceExtensions.GetJsonSerializerOptionsForRuntime(runtime),
            IJSStreamReferenceExtensions.GetJsonSerializerOptionsForReference(reference));
    }

    [TestMethod]
    public void ASubstituteReferenceFallsBackToGeoBlazorOptions()
    {
        Assert.AreSame(GeoBlazorSerialization.JsonSerializerOptions,
            IJSStreamReferenceExtensions.GetJsonSerializerOptionsForReference(Substitute.For<IJSObjectReference>()));
    }

    private static ReturnTransport Route(bool returnTypeIsProtobuf, Type? returnType)
    {
        return JsSyncManager.SelectReturnTransport(returnTypeIsProtobuf, returnType,
            JsSyncManager.ShippedServerTextReturnThreshold);
    }

    private sealed class BareJSRuntime : JSRuntime
    {
        protected override void BeginInvokeJS(long taskId, string identifier, string? argsJson,
            JSCallResultType resultType, long targetInstanceId)
        {
        }

        protected override void EndInvokeDotNet(DotNetInvocationInfo invocationInfo,
            in DotNetInvocationResult invocationResult)
        {
        }
    }
}
