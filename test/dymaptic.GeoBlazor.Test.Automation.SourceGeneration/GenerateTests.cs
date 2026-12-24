using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.Text;
using System.Collections.Immutable;
using System.Text;


namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration;

/// <summary>
///     Generates one <c>CORE_*</c> test class per test source file. Each generated method forwards to
///     <c>RunTestImplementation</c>, which the test-runner base class uses to drive the method in the browser.
/// </summary>
/// <remarks>
///     The parse is deliberately strict: a file whose declared tests cannot all be emitted reports an error instead of
///     producing a partial class, because a partial class compiles and reports green while running fewer tests.
/// </remarks>
[Generator]
public class GenerateTests : IIncrementalGenerator
{
    public void Initialize(IncrementalGeneratorInitializationContext context)
    {
        IncrementalValueProvider<ImmutableArray<AdditionalText>> testProvider =
            context.AdditionalTextsProvider.Collect();
        context.RegisterSourceOutput(testProvider, Generate);
    }

    private void Generate(SourceProductionContext context, ImmutableArray<AdditionalText> testClasses)
    {
        foreach (AdditionalText testClass in testClasses)
        {
            string? text = testClass.GetText()?.ToString();

            if (text is null)
            {
                continue;
            }

            string testClassName = testClass.Path.Split('/', '\\').Last().Split('.').First();
            bool isRazor = testClass.Path.EndsWith(".razor", StringComparison.OrdinalIgnoreCase);
            TestClassParseResult parse = TestClassParser.Parse(text, isRazor);
            ReportIssues(context, testClass.Path, parse.Issues);
            ReportCountMismatch(context, testClass.Path, parse);

            if (parse.Methods.Count == 0)
            {
                continue;
            }

            string className = $"CORE_{testClassName}";
            context.AddSource($"{className}.g.cs", BuildSource(className, testClassName, parse));
        }
    }

    private static void ReportCountMismatch(SourceProductionContext context, string path, TestClassParseResult parse)
    {
        if (parse.Methods.Count == parse.DeclaredTestMethodCount)
        {
            return;
        }

        context.ReportDiagnostic(Diagnostic.Create(GeneratorDiagnostics.TestCountMismatch, StartOfFile(path),
            Path.GetFileName(path), parse.DeclaredTestMethodCount, parse.Methods.Count));
    }

    private static void ReportIssues(SourceProductionContext context, string path, IReadOnlyList<ParseIssue> issues)
    {
        foreach (ParseIssue issue in issues)
        {
            DiagnosticDescriptor descriptor = issue.Kind switch
            {
                ParseIssueKind.UnbalancedMethodBody => GeneratorDiagnostics.UnbalancedMethodBody,
                _ => GeneratorDiagnostics.UnreadableTestMethod
            };
            context.ReportDiagnostic(Diagnostic.Create(descriptor, LocationAt(path, issue),
                Path.GetFileName(path), issue.LineNumber, issue.Message));
        }
    }

    private static string BuildSource(string className, string testClassName, TestClassParseResult parse)
    {
        StringBuilder sourceBuilder = new($$"""
                                            namespace dymaptic.GeoBlazor.Test.Automation;

                                            [TestClass]{{(parse.ClassAttributes.Count > 0
                                                    ? $"\n{string.Join("\n", parse.ClassAttributes)}"
                                                    : "")}}
                                            public class {{className}}: GeoBlazorTestClass
                                            {

                                            """);

        foreach (DiscoveredTestMethod testMethod in parse.Methods)
        {
            var methodName = testMethod.Name.Split('.').Last();
            IReadOnlyList<string> methodAttributes = testMethod.Attributes;

            sourceBuilder.AppendLine($$"""
                                           [TestMethod]{{(methodAttributes.Count > 0
                                                   ? $"\n    {string.Join("\n    ", methodAttributes)}"
                                                   : "")}}
                                           public Task {{methodName}}()
                                           {
                                               return RunTestImplementation($"{{testClassName}}.{nameof({{methodName}})}");
                                           }

                                       """);
        }

        sourceBuilder.AppendLine("}");

        return sourceBuilder.ToString();
    }

    private static Location StartOfFile(string path)
    {
        if (string.IsNullOrEmpty(path))
        {
            return Location.None;
        }

        var start = new LinePosition(0, 0);

        return Location.Create(path, new TextSpan(0, 0), new LinePositionSpan(start, start));
    }

    private static Location LocationAt(string path, ParseIssue issue)
    {
        if (string.IsNullOrEmpty(path))
        {
            return Location.None;
        }

        var position = new LinePosition(issue.LineNumber - 1, 0);

        return Location.Create(path, new TextSpan(issue.Offset, 0), new LinePositionSpan(position, position));
    }
}
