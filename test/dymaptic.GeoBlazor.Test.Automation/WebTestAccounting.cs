namespace dymaptic.GeoBlazor.Test.Automation;

/// <summary>
///     The rules that decide how the web stage accounts for a test: which discovered tests it counts, and
///     what it does with a hard failure. Both rules are pure, so they can be exercised without a browser, the
///     test app, or the harness's configuration — <c>dymaptic.GeoBlazor.Test.Unit</c> links this file and
///     covers them there.
/// </summary>
public static class WebTestAccounting
{
    /// <summary>
    ///     Whether the web stage counts a discovered test.
    /// </summary>
    /// <remarks>
    ///     An unattended web run passes <c>TestCategory!~AutomationExclude</c> to MSTest, so the denominator
    ///     drops the same tests. A prepared interactive run can explicitly select that category, in which
    ///     case those tests remain in the denominator.
    /// </remarks>
    /// <param name="categories">
    ///     The test's class and method categories, as discovered by reflection. The body reads only
    ///     <c>AutomationExclude</c> and <c>CIExclude</c> from this sequence.
    /// </param>
    /// <param name="isCi">Whether this run is a CI run.</param>
    /// <param name="includeAutomationExcluded">
    ///     Whether the host filter explicitly selects tests marked <c>AutomationExclude</c>.
    /// </param>
    public static bool IsCounted(IEnumerable<string> categories, bool isCi,
        bool includeAutomationExcluded = false)
    {
        string[] categoryArray = categories as string[] ?? categories.ToArray();

        // A CI run skips a test marked CICondition(ConditionMode.Exclude) before it reports anything, so it
        // must not sit in the denominator either.
        return (includeAutomationExcluded || !categoryArray.Contains("AutomationExclude"))
            && !(isCi && categoryArray.Contains("CIExclude"));
    }

    /// <summary>
    ///     Adds the records whose name the stage's accounting list does not already hold.
    /// </summary>
    /// <remarks>
    ///     A filter expression's <c>|</c> terms are parsed one at a time, so a test whose name matches two of them
    ///     arrives twice. Counting it twice reported a total larger than the results the stage received (25 of 27
    ///     passed, with no failures). One test reports one result, so it is selected and counted once.
    /// </remarks>
    /// <param name="target">The accounting list of one stage.</param>
    /// <param name="incoming">The records one filter term selected.</param>
    /// <param name="name">The name that identifies a test within the stage.</param>
    public static void AddEachTestOnce<T>(List<T> target, IEnumerable<T> incoming, Func<T, string> name)
    {
        HashSet<string> present = target.Select(name).ToHashSet(StringComparer.Ordinal);

        foreach (T record in incoming)
        {
            if (present.Add(name(record)))
            {
                target.Add(record);
            }
        }
    }

    /// <summary>
    ///     Whether a test's categories satisfy one positive or negative MSTest category filter.
    /// </summary>
    /// <remarks>
    ///     Negative filters apply to the test as a whole. An uncategorized test satisfies a negative filter,
    ///     while one matching category excludes the test even when another category does not match.
    /// </remarks>
    public static bool MatchesCategoryFilter(IEnumerable<string> categories, string filterValue,
        bool exactMatch, bool excludeMatches)
    {
        bool hasMatch = categories.Any(category => exactMatch
            ? category.Equals(filterValue, StringComparison.OrdinalIgnoreCase)
            : category.Contains(filterValue, StringComparison.OrdinalIgnoreCase));

        return excludeMatches ? !hasMatch : hasMatch;
    }

    /// <summary>
    ///     What to do with a failure the browser stage hit for one test.
    /// </summary>
    /// <remarks>
    ///     Only an inconclusive outcome is expected, and so silent. Membership in the accounting list says
    ///     nothing about this run: the web stage runs whichever tests the host selected, so a test the list
    ///     omits still ran and can still fail. That case is reported twice over, as the failure it is and as
    ///     the drift between the list and the host it means.
    /// </remarks>
    /// <param name="inconclusiveOutcome">Whether the page this run drove reported the test as inconclusive.</param>
    /// <param name="listedInWebTestScope">Whether the test is in the harness's web-test list.</param>
    public static FailureDisposition DispositionFor(bool inconclusiveOutcome, bool listedInWebTestScope)
    {
        if (inconclusiveOutcome)
        {
            return FailureDisposition.Suppress;
        }

        return listedInWebTestScope
            ? FailureDisposition.Report
            : FailureDisposition.ReportAndFlagAccountingGap;
    }

    /// <summary>
    ///     What the harness does with a failed browser test.
    /// </summary>
    public enum FailureDisposition
    {
        /// <summary>
        ///     The failure is expected, so it is not reported. Automation treats an inconclusive web test as a
        ///     skip: the test's own prerequisites are missing rather than its behavior being wrong.
        /// </summary>
        Suppress,

        /// <summary>
        ///     The failure is recorded and fails the test.
        /// </summary>
        Report,

        /// <summary>
        ///     The failure is recorded and fails the test, and the harness reports that the test is missing
        ///     from its web-test list. A test the browser stage ran is a test that list should hold, so this
        ///     means the harness's accounting has drifted away from what MSTest actually ran.
        /// </summary>
        ReportAndFlagAccountingGap
    }
}