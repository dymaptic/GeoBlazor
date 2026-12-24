namespace dymaptic.GeoBlazor.Test.Automation;

/// <summary>
///     The harness reads the Blazor test runner's own counters to decide a browser test's outcome. It used to wait
///     for <c>Passed: 1</c> with a five-second text timeout and never read <c>Failed</c> at all, so a test that was
///     still running - or one that failed inside the browser after its ten-second map wait - arrived as
///     "Locator expected to have text 'Passed: 1'" with the real failure unread.
/// </summary>
[TestClass]
public class BrowserRunCounterTests
{
    [TestMethod]
    [DataRow("Passed: 1", 1)]
    [DataRow("Passed: 0", 0)]
    [DataRow("  Failed: 3  ", 3)]
    [DataRow("Inconclusive: 2", 2)]
    [DataRow("Passed:", -1)]
    [DataRow("Passed: many", -1)]
    [DataRow("", -1)]
    [DataRow(null, -1)]
    public void ReadsTheCountOffARunnerCounter(string? text, int expected)
    {
        Assert.AreEqual(expected, GeoBlazorTestClass.ParseCounter(text));
    }

    /// <summary>
    ///     The one distinction the old wait could not make: <c>Passed: 0</c> means "no result yet" while the run
    ///     is in progress, and it read as a failure. A parsed count of zero is below the threshold the wait asks
    ///     for, so the wait keeps polling instead.
    /// </summary>
    [TestMethod]
    public void AZeroCounterIsNotYetAnOutcome()
    {
        Assert.IsLessThan(1, GeoBlazorTestClass.ParseCounter("Passed: 0"));
        Assert.IsLessThan(1, GeoBlazorTestClass.ParseCounter("Failed: 0"));
    }
}
