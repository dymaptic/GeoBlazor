using dymaptic.GeoBlazor.Test.Automation;
using Utilities;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the web stage's accounting rules, which the automation harness shares with this project through
///     its <c>WebTestAccounting.cs</c> link.
/// </summary>
/// <remarks>
///     The cases below pin the two rules, not the harness call sites that use them. Reaching either call site
///     needs the test app and a browser, so the membership check in <c>TestConfig.ParseFilters</c> and the catch
///     block in <c>GeoBlazorTestClass.RunTestImplementation</c> are left deliberately unpinned. A rule re-inlined
///     at one of those call sites therefore leaves this suite green; the web stage itself is what would notice.
/// </remarks>
[TestClass]
public class WebTestAccountingTests
{
    [TestMethod]
    [DataRow(null)]
    [DataRow("")]
    [DataRow("web")]
    public void UnattendedHostFilterDefaultsToAutomationExclusion(string? requestedFilter)
    {
        Assert.AreEqual("TestCategory!~AutomationExclude",
            BrowserTestFilter.ApplyAutomationExclusion(requestedFilter));
    }

    [TestMethod]
    public void WebRoutingKeywordHasNoAccountingExpression()
    {
        Assert.AreEqual("TestCategory!~AutomationExclude",
            BrowserTestFilter.ApplyAutomationExclusion("web"));
        Assert.IsNull(BrowserTestFilter.GetAccountingExpression("web"));
    }

    [TestMethod]
    public void ExistingHostFilterIsCombinedWithAutomationExclusion()
    {
        Assert.AreEqual("(FullyQualifiedName~MapView)&TestCategory!~AutomationExclude",
            BrowserTestFilter.ApplyAutomationExclusion("FullyQualifiedName~MapView"));
    }

    [TestMethod]
    public void ExplicitAutomationCategoryFilterOptsIn()
    {
        const string requestedFilter = "TestCategory~AutomationExclude";

        Assert.AreEqual(requestedFilter, BrowserTestFilter.ApplyAutomationExclusion(requestedFilter));
        Assert.IsTrue(BrowserTestFilter.IncludesAutomationExcluded(requestedFilter));
    }

    [TestMethod]
    public void OtherPositiveCategoryFilterDoesNotOptIn()
    {
        const string requestedFilter = "TestCategory=Widget";

        Assert.AreEqual("(TestCategory=Widget)&TestCategory!~AutomationExclude",
            BrowserTestFilter.ApplyAutomationExclusion(requestedFilter));
        Assert.IsFalse(BrowserTestFilter.IncludesAutomationExcluded(requestedFilter));
    }

    [TestMethod]
    public void AutomationExcludedWebTestIsNotCountedByDefault()
    {
        Assert.IsFalse(WebTestAccounting.IsCounted(["AutomationExclude"], isCi: false));
    }

    [TestMethod]
    public void AutomationExcludedWebTestIsCountedWhenExplicitlySelected()
    {
        Assert.IsTrue(WebTestAccounting.IsCounted(["AutomationExclude"], isCi: false,
            includeAutomationExcluded: true));
    }

    [TestMethod]
    public void NegativeCategoryFilterIncludesUncategorizedTest()
    {
        Assert.IsTrue(WebTestAccounting.MatchesCategoryFilter([], "AutomationExclude", exactMatch: false,
            excludeMatches: true));
    }

    [TestMethod]
    public void NegativeCategoryFilterExcludesWholeTestWhenOneCategoryMatches()
    {
        Assert.IsFalse(WebTestAccounting.MatchesCategoryFilter(["AutomationExclude", "Widget"],
            "AutomationExclude", exactMatch: false, excludeMatches: true));
    }

    [TestMethod]
    public void PlainWebTestIsCounted()
    {
        Assert.IsTrue(WebTestAccounting.IsCounted([], isCi: false));
    }

    [TestMethod]
    public void TestSelectedByTwoFilterTermsIsCountedOnce()
    {
        // `~MapViewTests|~GoToTests` are separate selections, so a test whose name matches both arrives once per
        // term. The count is the denominator the stage compares its results with, so the duplicate made a fully
        // green run report "never ran" tests and a total larger than the suite.
        List<string> selected = [];
        string[] mapViewTerm = ["MapViewTests.TestGoToMovesTheView", "MapViewTests.TestZoomChanges"];
        string[] goToTerm = ["MapViewTests.TestGoToMovesTheView", "GoToTests.TestGoToFromOnViewRendered"];

        WebTestAccounting.AddEachTestOnce(selected, mapViewTerm, name => name);
        WebTestAccounting.AddEachTestOnce(selected, goToTerm, name => name);

        CollectionAssert.AreEqual(new[]
        {
            "MapViewTests.TestGoToMovesTheView",
            "MapViewTests.TestZoomChanges",
            "GoToTests.TestGoToFromOnViewRendered"
        }, selected);
    }

    [TestMethod]
    public void RepeatedTermSelectsNothingNew()
    {
        List<string> selected = [];
        string[] term = ["MapViewTests.TestZoomChanges"];

        WebTestAccounting.AddEachTestOnce(selected, term, name => name);
        WebTestAccounting.AddEachTestOnce(selected, term, name => name);

        Assert.HasCount(1, selected);
    }

    [TestMethod]
    public void CiExcludedWebTestIsNotCountedInCi()
    {
        Assert.IsFalse(WebTestAccounting.IsCounted(["CIExclude"], isCi: true));
    }

    [TestMethod]
    public void CiExcludedWebTestIsCountedOutsideCi()
    {
        Assert.IsTrue(WebTestAccounting.IsCounted(["CIExclude"], isCi: false));
    }

    [TestMethod]
    public void FailedWebTestMissingFromTheAccountingListIsReported()
    {
        // A test that is absent from the list did not stop running, and its failure is real. Suppressing it
        // is how a repeatedly-failing test was reported as passed.
        Assert.AreEqual(WebTestAccounting.FailureDisposition.ReportAndFlagAccountingGap,
            WebTestAccounting.DispositionFor(inconclusiveOutcome: false, listedInWebTestScope: false));
    }

    [TestMethod]
    public void FailedWebTestInsideTheAccountingListIsReported()
    {
        Assert.AreEqual(WebTestAccounting.FailureDisposition.Report,
            WebTestAccounting.DispositionFor(inconclusiveOutcome: false, listedInWebTestScope: true));
    }

    [TestMethod]
    [DataRow(true)]
    [DataRow(false)]
    public void InconclusiveWebTestIsSuppressed(bool listedInWebTestScope)
    {
        Assert.AreEqual(WebTestAccounting.FailureDisposition.Suppress,
            WebTestAccounting.DispositionFor(inconclusiveOutcome: true, listedInWebTestScope: listedInWebTestScope));
    }

}