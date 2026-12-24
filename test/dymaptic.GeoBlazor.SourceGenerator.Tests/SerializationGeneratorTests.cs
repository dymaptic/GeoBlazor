using dymaptic.GeoBlazor.SourceGenerator.Shared;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using System.Collections.Immutable;
using System.Text.RegularExpressions;


namespace dymaptic.GeoBlazor.SourceGenerator.Tests;

/// <summary>
///     Tests for <see cref="SerializationGenerator" />'s syntax-only parameter resolution.
/// </summary>
/// <remarks>
///     The generator reads the arguments the code actually pushes into the interop
///     <c>params object?[]</c>, not the declared parameter list. Every shape it cannot read leaves the
///     method out of the generated records, which silently sends the call down the runtime reflection
///     path. These tests pin the shapes it does read and prove that each shape it does not read is
///     reported rather than dropped in silence.
/// </remarks>
[TestClass]
public class SerializationGeneratorTests
{
    /// <summary>
    ///     The three positional argument shapes the generator reads — a declared identifier, an
    ///     explicitly typed local, and an anonymous object — keep their call order in the record.
    /// </summary>
    [TestMethod]
    public void SupportedArgumentShapesKeepTheirCallOrder()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken,
                                             string name, int count)
                                         {
                                             List<string> names = [];

                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken, name, count, names, new { name });
                                         }
                                     """);

        (string generated, ImmutableArray<Diagnostic> diagnostics) = Generate(source);

        Assert.IsEmpty(diagnostics, "No argument shape here is unsupported.");

        AssertParameterTypesInOrder(generated, "string", "int", "List<string>", "object");
    }

    /// <summary>
    ///     Two arguments that share one identifier are two slots, not one. The record used to be keyed
    ///     by identifier, so a repeat collided with itself and the whole method was dropped.
    /// </summary>
    [TestMethod]
    public void RepeatedIdentifierKeepsBothArgumentSlots()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken,
                                             string value)
                                         {
                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken, value, value);
                                         }
                                     """);

        (string generated, ImmutableArray<Diagnostic> diagnostics) = Generate(source);

        Assert.IsEmpty(diagnostics, "A repeated identifier is positional, not a collision.");

        AssertParameterTypesInOrder(generated, "string", "string");
    }

    /// <summary>
    ///     A skipped record is reported with the class, the method, and the reason, so the runtime
    ///     fallback is visible instead of silent.
    /// </summary>
    [TestMethod]
    public void SkippedRecordIsReportedWithClassMethodAndReason()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken)
                                         {
                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken, this.Name);
                                         }
                                     """);

        (string generated, ImmutableArray<Diagnostic> diagnostics) = Generate(source);

        Assert.HasCount(1, diagnostics);

        Diagnostic diagnostic = diagnostics[0];
        Assert.AreEqual("GBSG001", diagnostic.Id);
        Assert.AreEqual(DiagnosticSeverity.Info, diagnostic.Severity);

        Assert.Contains("'TestComponent.DoThing'", diagnostic.GetMessage(),
            "The report names the skipped method's class and method.");

        Assert.Contains("falls back to runtime parameter inference", diagnostic.GetMessage(),
            "The report says what happens instead of a record.");

        Assert.DoesNotContain("new SerializableMethodRecord", generated,
            "A skipped method contributes no record.");
    }

    /// <summary>
    ///     A member access in an argument position is not resolvable from syntax and is reported.
    /// </summary>
    [TestMethod]
    public void MemberAccessArgumentIsReported()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken)
                                         {
                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken, this.Name);
                                         }
                                     """);

        AssertSkipReason(source, "argument 0 is a SimpleMemberAccessExpression");
    }

    /// <summary>
    ///     A named argument shifts every later position, so the fixed-prefix arithmetic cannot be trusted
    ///     and the method is reported instead of guessed at.
    /// </summary>
    [TestMethod]
    public void NamedArgumentIsReported()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken,
                                             string value)
                                         {
                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken: cancellationToken, value);
                                         }
                                     """);

        AssertSkipReason(source, "passes a named argument");
    }

    /// <summary>
    ///     A <c>params</c> identifier stands for any number of arguments, so it cannot fill one slot.
    /// </summary>
    [TestMethod]
    public void ParamsArgumentIsReported()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken,
                                             params string[] values)
                                         {
                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken, values);
                                         }
                                     """);

        AssertSkipReason(source, "argument 'values' is a params parameter");
    }

    /// <summary>
    ///     A <c>var</c> local carries no type without a semantic model, so the argument is reported.
    /// </summary>
    [TestMethod]
    public void VarLocalArgumentIsReported()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken)
                                         {
                                             var value = "text";

                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken, value);
                                         }
                                     """);

        AssertSkipReason(source, "the type of argument 'value' is not declared");
    }

    /// <summary>
    ///     A method with no recognizable interop call has no arguments to read, and the absence is
    ///     reported rather than passed over.
    /// </summary>
    [TestMethod]
    public void MissingInteropCallIsReported()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public Task DoThing(CancellationToken cancellationToken)
                                         {
                                             return Task.CompletedTask;
                                         }
                                     """);

        AssertSkipReason(source, "no GeoBlazor interop call was recognized");
    }

    /// <summary>
    ///     Two interop calls leave the record's source of truth ambiguous, so the method is reported
    ///     instead of binding to one of them.
    /// </summary>
    [TestMethod]
    public void MultipleInteropCallsAreReported()
    {
        string source = TypeWithBody("""
                                         [SerializedMethod]
                                         public async Task DoThing(CancellationToken cancellationToken,
                                             string value)
                                         {
                                             await JsComponentReference.InvokeJsMethod<object?>(
                                                 nameof(DoThing), nameof(TestComponent), null,
                                                 cancellationToken, value);

                                             await JsComponentReference.InvokeVoidJsMethod(
                                                 nameof(TestComponent), nameof(TestComponent),
                                                 cancellationToken, value);
                                         }
                                     """);

        AssertSkipReason(source, "more than one GeoBlazor interop call was recognized");
    }

    #region Helpers

    /// <summary>
    ///     Wraps a method declaration in a component that supplies the interop receiver the generator
    ///     expects to see in the body.
    /// </summary>
    private static string TypeWithBody(string body)
    {
        return $$"""
                 using System.Collections.Generic;
                 using System.Threading;
                 using System.Threading.Tasks;

                 public class TestComponent
                 {
                     public string? Name { get; set; }

                     public object? JsComponentReference { get; set; }

                 {{body}}
                 }
                 """;
    }

    /// <summary>
    ///     Runs the generator over a single parsed type with no protobuf definitions.
    /// </summary>
    private static (string Generated, ImmutableArray<Diagnostic> Diagnostics) Generate(string source)
    {
        CSharpParseOptions options = CSharpParseOptions.Default.WithLanguageVersion(LanguageVersion.Latest);
        SyntaxTree tree = CSharpSyntaxTree.ParseText(source, options);

        BaseTypeDeclarationSyntax type = tree.GetCompilationUnitRoot()
            .DescendantNodes()
            .OfType<BaseTypeDeclarationSyntax>()
            .First();

        (string _, string generated, ImmutableArray<Diagnostic> diagnostics) =
            SerializationGenerator.BuildSerializationData([type], []);

        return (generated, diagnostics);
    }

    /// <summary>
    ///     Asserts exactly one <c>GBSG001</c> report whose message carries the expected reason.
    /// </summary>
    private static void AssertSkipReason(string source, string expectedReason)
    {
        (string generated, ImmutableArray<Diagnostic> diagnostics) = Generate(source);

        Assert.HasCount(1, diagnostics);

        Diagnostic diagnostic = diagnostics[0];
        Assert.AreEqual("GBSG001", diagnostic.Id);
        Assert.Contains(expectedReason, diagnostic.GetMessage());
        Assert.DoesNotContain("new SerializableMethodRecord", generated);
    }

    /// <summary>
    ///     Asserts the method's parameter records are exactly the expected types, in call order.
    /// </summary>
    private static void AssertParameterTypesInOrder(string generated, params string[] expectedTypes)
    {
        List<string> actualTypes = ParameterTypesOf(generated, "doThing");

        Assert.AreEqual(string.Join(", ", expectedTypes), string.Join(", ", actualTypes),
            "Expected the method's parameter records in call order.");
    }

    /// <summary>
    ///     Reads the parameter types out of the generated record for one method, in call order.
    /// </summary>
    private static List<string> ParameterTypesOf(string generated, string methodName)
    {
        int methodIndex = generated.IndexOf($"new SerializableMethodRecord(\"{methodName}\"",
            StringComparison.Ordinal);

        Assert.IsGreaterThanOrEqualTo(0, methodIndex,
            $"Expected a generated record for '{methodName}'.");

        int listStart = generated.IndexOf('[', methodIndex);
        int listEnd = generated.IndexOf(']', listStart);
        string parameterList = generated[listStart..listEnd];

        return parameterRecordPattern.Matches(parameterList)
            .Select(match => match.Groups[1].Value)
            .ToList();
    }

    private static readonly Regex parameterRecordPattern =
        new(@"new SerializableParameterRecord\(typeof\((.+?)\),");

    #endregion
}