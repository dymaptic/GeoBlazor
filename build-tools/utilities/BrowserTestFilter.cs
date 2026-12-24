namespace Utilities;

/// <summary>
///     Builds the MSTest host filter for unattended browser-test runs and recognizes the explicit opt-in.
/// </summary>
public static class BrowserTestFilter
{
    /// <summary>
    ///     The MSTest filter that removes tests requiring prepared interactive prerequisites.
    /// </summary>
    public const string AutomationExclusion = "TestCategory!~AutomationExclude";

    /// <summary>
    ///     Applies the unattended AutomationExclude rule to the filter sent to the MSTest host.
    /// </summary>
    public static string ApplyAutomationExclusion(string? requestedFilter)
    {
        if (string.IsNullOrWhiteSpace(requestedFilter)
            || requestedFilter.Equals("web", StringComparison.OrdinalIgnoreCase))
        {
            return AutomationExclusion;
        }

        if (IncludesAutomationExcluded(requestedFilter)
            || requestedFilter.Contains(AutomationExclusion, StringComparison.OrdinalIgnoreCase))
        {
            return requestedFilter;
        }

        return $"({requestedFilter})&{AutomationExclusion}";
    }

    /// <summary>
    ///     Converts a requested GBTest filter into the expression the accounting parser should evaluate.
    /// </summary>
    /// <remarks>
    ///     The <c>web</c> keyword routes work inside the harness and is not an MSTest name filter. GBTest
    ///     carries that routing choice through <c>WEB_ONLY</c>, so accounting must not parse the keyword.
    /// </remarks>
    public static string? GetAccountingExpression(string? requestedFilter)
    {
        return string.IsNullOrWhiteSpace(requestedFilter)
            || requestedFilter.Equals("web", StringComparison.OrdinalIgnoreCase)
                ? null
                : requestedFilter;
    }

    /// <summary>
    ///     Whether a filter explicitly selects the AutomationExclude category.
    /// </summary>
    public static bool IncludesAutomationExcluded(string? requestedFilter)
    {
        if (string.IsNullOrWhiteSpace(requestedFilter))
        {
            return false;
        }

        foreach (string expression in requestedFilter.Split(['|', '&']))
        {
            string categoryFilter = expression.Trim().Trim('(', ')');

            if (categoryFilter.StartsWith("TestCategory=", StringComparison.OrdinalIgnoreCase))
            {
                string value = categoryFilter["TestCategory=".Length..];

                if (value.Equals("AutomationExclude", StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
            }
            else if (categoryFilter.StartsWith("TestCategory~", StringComparison.OrdinalIgnoreCase))
            {
                string value = categoryFilter["TestCategory~".Length..];

                if ("AutomationExclude".Contains(value, StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
            }
        }

        return false;
    }
}