namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration;

/// <summary>
///     One test method discovered in a test source file.
/// </summary>
/// <param name="Name">The declared method name.</param>
/// <param name="Attributes">The attributes declared on the method besides <c>[TestMethod]</c>, as source lines.</param>
public sealed record DiscoveredTestMethod(string Name, IReadOnlyList<string> Attributes);

/// <summary>
///     The kinds of problem the parser can report.
/// </summary>
public enum ParseIssueKind
{
    /// <summary>An <c>[TestMethod]</c> attribute was not followed by a readable method declaration.</summary>
    UnreadableTestMethod,

    /// <summary>A method body never closed, so everything after it would have been ignored.</summary>
    UnbalancedMethodBody
}

/// <summary>
///     Something the parser could not account for. Every issue is reported as a build error, because a parse the
///     generator cannot complete silently drops tests.
/// </summary>
/// <param name="Kind">Which problem was found.</param>
/// <param name="LineNumber">The one-based line the issue was found on.</param>
/// <param name="Offset">The zero-based character offset of that line in the file.</param>
/// <param name="Message">What went wrong, in terms of the source.</param>
public sealed record ParseIssue(ParseIssueKind Kind, int LineNumber, int Offset, string Message);

/// <summary>
///     The outcome of parsing one test source file.
/// </summary>
/// <param name="Methods">The test methods discovered, in source order.</param>
/// <param name="ClassAttributes">Attributes that belong on the generated test class.</param>
/// <param name="Issues">Anything the parser could not account for.</param>
/// <param name="DeclaredTestMethodCount">
///     How many <c>[TestMethod]</c> attributes the file declares in code, comments and literals excluded.
/// </param>
public sealed record TestClassParseResult(
    IReadOnlyList<DiscoveredTestMethod> Methods,
    IReadOnlyList<string> ClassAttributes,
    IReadOnlyList<ParseIssue> Issues,
    int DeclaredTestMethodCount);
