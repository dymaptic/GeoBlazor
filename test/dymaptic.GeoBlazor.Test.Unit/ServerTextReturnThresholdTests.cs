using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Settings;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the Blazor Server text-return threshold a host configures through
///     <c>GeoBlazor:ServerTextReturnThreshold</c>: its default, zero as "stream every return", a custom value, the
///     cap by the call's payload limit, rejection of negatives, and binding from configuration.
/// </summary>
/// <remarks>
///     The threshold is process-wide, as <see cref="JsSyncManager.DefaultMaxPayloadSize" /> is, so these tests
///     change it and must not run beside tests that read it.
/// </remarks>
[TestClass]
[DoNotParallelize]
public sealed class ServerTextReturnThresholdTests
{
    [TestInitialize]
    public async Task TakeTheSettingsGate()
    {
        await ProcessWideSettingsGate.EnterAsync(nameof(ServerTextReturnThresholdTests));
    }

    [TestCleanup]
    public void RestoreDefault()
    {
        JsSyncManager.ServerTextReturnThreshold = JsSyncManager.ShippedServerTextReturnThreshold;
        ProcessWideSettingsGate.Exit();
    }

    [TestMethod]
    public void ServerUsesTheSixteenKilobyteDefault()
    {
        Assert.AreEqual(16 * 1024, JsSyncManager.ServerTextReturnThreshold);
        Assert.AreEqual(16 * 1024,
            JsSyncManager.GetTextReturnThreshold(JsSyncManager.ShippedDefaultMaxPayloadSize, true));
    }

    [TestMethod]
    public void ZeroStreamsEveryServerReturn()
    {
        JsSyncManager.ServerTextReturnThreshold = 0;

        long threshold = JsSyncManager.GetTextReturnThreshold(JsSyncManager.ShippedDefaultMaxPayloadSize, true);

        Assert.AreEqual(0, threshold);
        Assert.AreEqual(ReturnTransport.Stream, JsSyncManager.SelectReturnTransport(false, typeof(string), threshold));
    }

    [TestMethod]
    public void ACustomValueIsUsedInServer()
    {
        JsSyncManager.ServerTextReturnThreshold = 4096;

        Assert.AreEqual(4096, JsSyncManager.GetTextReturnThreshold(JsSyncManager.ShippedDefaultMaxPayloadSize, true));
    }

    [TestMethod]
    public void WebAssemblyAndHybridIgnoreTheSetting()
    {
        JsSyncManager.ServerTextReturnThreshold = 0;

        Assert.AreEqual(JsSyncManager.TextReturnThreshold,
            JsSyncManager.GetTextReturnThreshold(JsSyncManager.ShippedDefaultMaxPayloadSize, false));
    }

    [TestMethod]
    public void TheCallsPayloadLimitCapsTheConfiguredValue()
    {
        JsSyncManager.ServerTextReturnThreshold = 100_000;

        Assert.AreEqual(5000, JsSyncManager.GetTextReturnThreshold(5000, true));
    }

    [TestMethod]
    public void ANegativeValueIsRejected()
    {
        Assert.ThrowsExactly<ArgumentOutOfRangeException>(() => JsSyncManager.ServerTextReturnThreshold = -1);
        Assert.AreEqual(JsSyncManager.ShippedServerTextReturnThreshold, JsSyncManager.ServerTextReturnThreshold);
    }

    [TestMethod]
    public void RegistrationBindsTheThresholdFromConfiguration()
    {
        IConfiguration configuration = BuildConfiguration("2048");

        Assert.AreEqual(2048, configuration.GetSection("GeoBlazor").Get<GeoBlazorSettings>()!.ServerTextReturnThreshold,
            "The configuration key did not bind to GeoBlazorSettings.ServerTextReturnThreshold.");

        DependencyExtension.AddGeoBlazor(new ServiceCollection(), configuration);

        Assert.AreEqual(2048, JsSyncManager.ServerTextReturnThreshold);
    }

    [TestMethod]
    public void RegistrationAcceptsZero()
    {
        DependencyExtension.AddGeoBlazor(new ServiceCollection(), BuildConfiguration("0"));

        Assert.AreEqual(0, JsSyncManager.ServerTextReturnThreshold);
    }

    [TestMethod]
    public void RegistrationRejectsANegativeThreshold()
    {
        ArgumentOutOfRangeException exception = Assert.ThrowsExactly<ArgumentOutOfRangeException>(() =>
            DependencyExtension.AddGeoBlazor(new ServiceCollection(), BuildConfiguration("-1")));

        StringAssert.Contains(exception.Message, nameof(GeoBlazorSettings.ServerTextReturnThreshold));
        Assert.AreEqual(JsSyncManager.ShippedServerTextReturnThreshold, JsSyncManager.ServerTextReturnThreshold,
            "A rejected threshold must not reach the process-wide value.");
    }

    [TestMethod]
    public void RegistrationWithoutTheKeyKeepsTheCurrentValue()
    {
        JsSyncManager.ServerTextReturnThreshold = 1234;

        DependencyExtension.AddGeoBlazor(new ServiceCollection(), new ConfigurationBuilder().Build());

        Assert.AreEqual(1234, JsSyncManager.ServerTextReturnThreshold);
    }

    private static IConfiguration BuildConfiguration(string threshold)
    {
        return new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["GeoBlazor:ServerTextReturnThreshold"] = threshold
            })
            .Build();
    }
}
