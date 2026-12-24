using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Settings;
using Microsoft.JSInterop;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the event-argument envelope: the size rule that decides whether a payload crosses as text, and the
///     reader that turns either form into the handler's event type.
/// </summary>
/// <remarks>
///     A streamed event cost about 2.3 to 3.3 ms in Blazor Server against 0.7 to 1.0 ms for the text, so Server
///     sends a payload under <see cref="JsSyncManager.EventTextThreshold" /> in the call itself. WebAssembly and
///     Hybrid always stream, because the benchmark found no gain there.
/// </remarks>
[TestClass]
public sealed class EventArgumentTransportTests
{
    [TestMethod]
    public void ServerSendsAnEventAsTextUpToTheConfiguredThreshold()
    {
        Assert.AreEqual(16 * 1024, JsSyncManager.GetEventTextThreshold(isServer: true, 16 * 1024),
            "Server compares an event payload against the configured threshold.");
        Assert.AreEqual(4096, JsSyncManager.GetEventTextThreshold(isServer: true, 4096));
    }

    [TestMethod]
    public void WebAssemblyAndHybridStreamEveryEvent()
    {
        Assert.AreEqual(0, JsSyncManager.GetEventTextThreshold(isServer: false, 16 * 1024),
            "Outside Server a threshold of zero keeps the stream those hosts already used.");
        Assert.AreEqual(0, JsSyncManager.GetEventTextThreshold(isServer: false, 1024 * 1024));
    }

    [TestMethod]
    public void AZeroConfiguredThresholdStreamsEveryEvent()
    {
        Assert.AreEqual(0, JsSyncManager.GetEventTextThreshold(isServer: true, 0),
            "A host that streams every return streams every event too.");
    }

    [TestMethod]
    public void TheServerThresholdIsCappedByThePayloadCeiling()
    {
        Assert.AreEqual(JsSyncManager.ShippedDefaultMaxPayloadSize,
            JsSyncManager.GetEventTextThreshold(isServer: true, JsSyncManager.ShippedDefaultMaxPayloadSize * 4),
            "An event payload may not cross as text above the process-wide payload ceiling.");
    }

    [TestMethod]
    public async Task ATextArgumentDeserializesWithGeoBlazorOptions()
    {
        JsEventArgument argument = new("""{"name":"text-arm","count":3}""", null);

        EventArgumentPayload? payload = await argument.ReadAsync<EventArgumentPayload?>();

        Assert.IsNotNull(payload);
        Assert.AreEqual("text-arm", payload.Name);
        Assert.AreEqual(3, payload.Count);
    }

    [TestMethod]
    public async Task AStreamedArgumentDeserializesFromItsStream()
    {
        JsEventArgument argument = new(null, JSStreamReferenceFactory.Create("""{"name":"stream-arm"}"""));

        EventArgumentPayload? payload = await argument.ReadAsync<EventArgumentPayload?>();

        Assert.IsNotNull(payload);
        Assert.AreEqual("stream-arm", payload.Name);
    }

    [TestMethod]
    public async Task TheRuntimeTypedReadServesTheReactiveCallbacks()
    {
        JsEventArgument argument = new("""{"count":7}""", null);

        object? payload = await argument.ReadAsync(typeof(EventArgumentPayload));

        Assert.IsInstanceOfType<EventArgumentPayload>(payload);
        Assert.AreEqual(7, ((EventArgumentPayload)payload!).Count);
    }

    [TestMethod]
    public async Task AnArgumentCarryingNeitherFormReadsAsNoPayload()
    {
        Assert.IsNull(await new JsEventArgument(null, null).ReadAsync<EventArgumentPayload?>());
        Assert.IsNull(await new JsEventArgument(null, null).ReadAsync(typeof(EventArgumentPayload)));
    }

    /// <summary>
    ///     A payload with one member of each kind a generated event type carries: a string and a number.
    /// </summary>
    private sealed record EventArgumentPayload(string? Name, int Count);
}
