using Microsoft.CodeAnalysis;


namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration;

/// <summary>
///     The diagnostics this generator reports. Each one marks a parse the generator could not complete, because an
///     incomplete parse silently drops tests: the generated class compiles, the browser suite reports green, and the
///     missing tests never appear in any count.
/// </summary>
public static class GeneratorDiagnostics
{
    /// <summary>
    ///     Reported when a test file declares more <c>[TestMethod]</c> attributes than the generator emitted.
    /// </summary>
    public static readonly DiagnosticDescriptor TestCountMismatch = new(
        id: "GBTST001",
        title: "Generated test class is missing declared tests",
        messageFormat:
        "'{0}' declares {1} [TestMethod] method(s) but the generated test class contains {2}. Every declared test must "
        + "be emitted, or the browser suite silently runs fewer tests than the file contains.",
        category: TestCategory,
        DiagnosticSeverity.Error,
        isEnabledByDefault: true);

    /// <summary>
    ///     Reported when an <c>[TestMethod]</c> attribute is not followed by a method declaration the generator can
    ///     read.
    /// </summary>
    public static readonly DiagnosticDescriptor UnreadableTestMethod = new(
        id: "GBTST002",
        title: "Test method declaration could not be read",
        messageFormat: "'{0}', line {1}: {2}",
        category: TestCategory,
        DiagnosticSeverity.Error,
        isEnabledByDefault: true);

    /// <summary>
    ///     Reported when a method body never closes, which would hide every test after it.
    /// </summary>
    public static readonly DiagnosticDescriptor UnbalancedMethodBody = new(
        id: "GBTST003",
        title: "Test method body never closes",
        messageFormat: "'{0}', line {1}: {2}",
        category: TestCategory,
        DiagnosticSeverity.Error,
        isEnabledByDefault: true);

    private const string TestCategory = "GeoBlazor.TestGeneration";
}
