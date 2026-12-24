namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration.Tests;

/// <summary>
///     Pins the parse that decides which tests exist. A boundary lost here is silent: the generated class still
///     compiles, the browser suite still reports green, and the missing tests never appear in any count.
/// </summary>
[TestClass]
public class GenerateTestsTests
{
    [TestMethod]
    public void TestSketchWidgetFileEmitsEveryDeclaredTestMethod()
    {
        (string path, string text) = TestComponentDirectory.Read("SketchWidgetTests.razor");
        int declared = TestClassParser.Parse(text, isRazor: true).DeclaredTestMethodCount;

        GeneratorRun run = GeneratorHarness.Run((path, text));

        Assert.IsEmpty(run.Diagnostics, Describe(run.Diagnostics));
        string source = run.SingleSource("CORE_SketchWidgetTests.g.cs");
        Assert.AreEqual(declared, TestComponentDirectory.CountTestMethodAttributes(source),
            "This file nests dictionaries whose closing braces share a line, which is what used to end the method body "
            + "early and truncate everything after it.");
        Assert.Contains("TestCanSetVisibleElements", source);
        Assert.Contains("TestCanSetSnappingFeatureSourcesAtRuntime", source);
        Assert.Contains("TestFallsBackToDefaultGraphicsLayerWithoutALayer", source);
        Assert.Contains("TestCanSetFeatureSnappingLayerSourceAtRuntime", source);
    }

    [TestMethod]
    public void TestEverySharedTestComponentEmitsEveryDeclaredTestMethod()
    {
        var files = TestComponentDirectory.Files()
            .Select(file => (Path: file, Text: File.ReadAllText(file)))
            .ToArray();
        GeneratorRun run = GeneratorHarness.Run(files);
        var failures = new List<string>();

        foreach ((string path, string text) in files)
        {
            bool isRazor = path.EndsWith(".razor", StringComparison.OrdinalIgnoreCase);
            TestClassParseResult parse = TestClassParser.Parse(text, isRazor);
            string generatedName = $"CORE_{Path.GetFileName(path).Split('.')[0]}.g.cs";
            int emitted = run.Sources.TryGetValue(generatedName, out string? source)
                ? TestComponentDirectory.CountTestMethodAttributes(source)
                : 0;

            foreach (ParseIssue issue in parse.Issues)
            {
                failures.Add($"{Path.GetFileName(path)} line {issue.LineNumber}: {issue.Message}");
            }

            if (emitted != parse.DeclaredTestMethodCount)
            {
                failures.Add($"{Path.GetFileName(path)} declares {parse.DeclaredTestMethodCount} [TestMethod] "
                    + $"attribute(s) but the generator emitted {emitted}.");
            }
        }

        Assert.IsEmpty(failures,
            $"{failures.Count} file(s) lost tests:{Environment.NewLine}{string.Join(Environment.NewLine, failures)}");
        Assert.IsEmpty(run.Diagnostics, Describe(run.Diagnostics));
    }

    [TestMethod]
    public void TestNestedDictionariesDoNotEndTheMethodBodyEarly()
    {
        const string source = """
                              @inherits TestRunnerBase

                              @code {
                                  [TestMethod]
                                  public async Task TestCanSetVisibleElements(Action renderHandler)
                                  {
                                      Dictionary<string, object> args = new()
                                      {
                                          { "settingsMenu", true },
                                          { "createTools", new Dictionary<string, bool>
                                          {
                                              { "point", false },
                                              { "polygon", true }
                                          } }
                                      };
                                      await Task.CompletedTask;
                                  }

                                  [TestMethod]
                                  public async Task TestSecondMethod(Action renderHandler)
                                  {
                                      await Task.CompletedTask;
                                  }
                              }
                              """;

        GeneratorRun run = GeneratorHarness.Run(
            (Path.Combine(TestComponentDirectory.Path, "NestedDictionaryTests.razor"), source));
        string generated = run.SingleSource("CORE_NestedDictionaryTests.g.cs");

        Assert.IsEmpty(run.Diagnostics, Describe(run.Diagnostics));
        Assert.AreEqual(2, TestComponentDirectory.CountTestMethodAttributes(generated));
        Assert.Contains("TestSecondMethod", generated);
    }

    [TestMethod]
    public void TestBracesInStringsCommentsCharactersAndMarkupAreNotStructure()
    {
        const string source = """"
                              @inherits TestRunnerBase

                              @* A Razor comment with an unbalanced } brace in it. *@

                              <style>
                                  .test-runner { display: block;
                              </style>

                              @{
                                  base.BuildRenderTree(__builder);
                              }

                              @code {
                                  private const string Regular = "an unbalanced { brace";
                                  private const string Verbatim = @"a ""quoted"" unbalanced } brace";
                                  private const string Raw = """an unbalanced { brace""";
                                  private const string Interpolated = $"value {Regular} and {Verbatim}";

                                  [TestMethod]
                                  public async Task TestFirstMethod(Action renderHandler)
                                  {
                                      // A line comment with a { brace.
                                      char open = '{';
                                      char close = '}';
                                      /* A block comment with a } brace. */
                                      await Task.CompletedTask;
                                  }

                                  [TestMethod]
                                  public async Task TestSecondMethod(Action renderHandler)
                                  {
                                      await Task.CompletedTask;
                                  }
                              }
                              """";

        GeneratorRun run = GeneratorHarness.Run(
            (Path.Combine(TestComponentDirectory.Path, "HazardsTests.razor"), source));
        string generated = run.SingleSource("CORE_HazardsTests.g.cs");

        Assert.IsEmpty(run.Diagnostics, Describe(run.Diagnostics));
        Assert.AreEqual(2, TestComponentDirectory.CountTestMethodAttributes(generated));
        Assert.Contains("TestSecondMethod", generated);
    }

    [TestMethod]
    public void TestRenderFragmentsAndLambdasDoNotTruncateTheCodeBlock()
    {
        const string source = """
                              @inherits TestRunnerBase

                              @code {
                                  private int _value = 1;

                                  [TestMethod]
                                  public async Task TestBeforeFragment(Action renderHandler)
                                  {
                                      Func<int, int> doubled = value =>
                                      {
                                          return value * 2;
                                      };
                                      Assert.AreEqual(2, doubled(_value));
                                      await Task.CompletedTask;
                                  }

                                  [TestMethod]
                                  public async Task TestWithRenderFragment(Action renderHandler)
                                  {
                                      AddMapRenderFragment(
                                          @<div style="display: block;">
                                              <MapView OnViewRendered="renderHandler">
                                                  <Map>
                                                      <FeatureLayer Url="https://example.com/0" />
                                                  </Map>
                                              </MapView>
                                              @if (_value > 0)
                                              {
                                                  <span class="marker">{ not C# brace text</span>
                                              }
                                          </div>);

                                      await Task.CompletedTask;
                                  }

                                  [TestMethod]
                                  public void TestAfterFragment()
                                  {
                                      _value = 2;
                                  }
                              }
                              """;

        GeneratorRun run = GeneratorHarness.Run(
            (Path.Combine(TestComponentDirectory.Path, "RenderFragmentTests.razor"), source));
        string generated = run.SingleSource("CORE_RenderFragmentTests.g.cs");

        Assert.IsEmpty(run.Diagnostics, Describe(run.Diagnostics));
        Assert.AreEqual(3, TestComponentDirectory.CountTestMethodAttributes(generated));
        Assert.Contains("TestAfterFragment", generated);
    }

    [TestMethod]
    public void TestCommentedOutTestMethodIsNeitherDeclaredNorEmitted()
    {
        const string source = """
                              public class WmsTests
                              {
                                  //[TestMethod]
                                  public async Task TestRetiredScenario()
                                  {
                                      await Task.CompletedTask;
                                  }

                                  [TestMethod]
                                  public async Task TestKeptScenario()
                                  {
                                      await Task.CompletedTask;
                                  }
                              }
                              """;

        TestClassParseResult parse = TestClassParser.Parse(source, isRazor: false);
        GeneratorRun run = GeneratorHarness.Run((Path.Combine(TestComponentDirectory.Path, "WmsTests.cs"), source));

        Assert.AreEqual(1, parse.DeclaredTestMethodCount);
        Assert.HasCount(1, parse.Methods);
        Assert.IsEmpty(run.Diagnostics, Describe(run.Diagnostics));
        Assert.Contains("TestKeptScenario", run.SingleSource("CORE_WmsTests.g.cs"));
    }

    [TestMethod]
    public void TestUnreadableDeclarationAfterTestMethodFailsTheBuild()
    {
        const string source = """
                              public class BrokenTests
                              {
                                  [TestMethod]
                                  private int _notAMethod;

                                  [TestMethod]
                                  public async Task TestStillParsed()
                                  {
                                      await Task.CompletedTask;
                                  }
                              }
                              """;

        GeneratorRun run = GeneratorHarness.Run((Path.Combine(TestComponentDirectory.Path, "BrokenTests.cs"), source));

        Assert.IsTrue(run.Diagnostics.Any(IsError), "An unreadable declaration must fail the build.");
        Assert.IsTrue(run.Diagnostics.Any(diagnostic =>
                diagnostic.Id == GeneratorDiagnostics.UnreadableTestMethod.Id),
            Describe(run.Diagnostics));
        Assert.Contains("BrokenTests.cs", run.Diagnostics.First(IsError).GetMessage());
    }

    [TestMethod]
    public void TestDeclaredTestCountMismatchFailsTheBuild()
    {
        const string source = """
                              public class UnclosedTests
                              {
                                  [TestMethod]
                                  public async Task TestNeverCloses()
                                  {
                                      await Task.CompletedTask;

                                  [TestMethod]
                                  public async Task TestSwallowed()
                                  {
                                      await Task.CompletedTask;
                                  }
                              }
                              """;

        GeneratorRun run =
            GeneratorHarness.Run((Path.Combine(TestComponentDirectory.Path, "UnclosedTests.cs"), source));
        TestClassParseResult parse = TestClassParser.Parse(source, isRazor: false);

        Assert.AreEqual(2, parse.DeclaredTestMethodCount);
        Assert.HasCount(1, parse.Methods);
        Assert.IsTrue(run.Diagnostics.Any(diagnostic =>
                diagnostic.Id == GeneratorDiagnostics.TestCountMismatch.Id
                && diagnostic.Severity == Microsoft.CodeAnalysis.DiagnosticSeverity.Error),
            Describe(run.Diagnostics));
    }

    [TestMethod]
    public void TestUnclosedMethodBodyFailsTheBuild()
    {
        const string source = """
                              public class SwallowedTests
                              {
                                  [TestMethod]
                                  public async Task TestNeverCloses()
                                  {
                                      await Task.CompletedTask;

                                  [TestMethod]
                                  public async Task TestSwallowed()
                                  {
                                      await Task.CompletedTask;
                              """;

        GeneratorRun run =
            GeneratorHarness.Run((Path.Combine(TestComponentDirectory.Path, "SwallowedTests.cs"), source));

        Assert.IsTrue(run.Diagnostics.Any(diagnostic =>
                diagnostic.Id == GeneratorDiagnostics.UnbalancedMethodBody.Id),
            Describe(run.Diagnostics));
    }

    [TestMethod]
    public void TestCharLiteralInsideAnInterpolationHoleKeepsTheTestsAfterIt()
    {
        const string source = """
                              public class QuotedTests
                              {
                                  private string _braces = $"{'{'}";

                                  [TestMethod]
                                  public async Task TestStillParsed()
                                  {
                                      await Task.CompletedTask;
                                  }
                              }
                              """;

        TestClassParseResult parse = TestClassParser.Parse(source, isRazor: false);

        Assert.AreEqual(1, parse.DeclaredTestMethodCount);
        Assert.IsEmpty(parse.Issues, string.Join(Environment.NewLine, parse.Issues.Select(issue => issue.Message)));
    }

    [TestMethod]
    public void TestSingleLineMethodBodyIsNotReportedAsMissing()
    {
        const string source = """
                              public class CompactTests
                              {
                                  [TestMethod]
                                  public void TestEmpty() { }

                                  [TestMethod]
                                  public void TestWithBodyNextLine()
                                  {
                                  }

                                  [TestMethod]
                                  public void TestAfterThem()
                                  {
                                  }
                              }
                              """;

        TestClassParseResult parse = TestClassParser.Parse(source, isRazor: false);

        Assert.AreEqual(3, parse.DeclaredTestMethodCount);
        Assert.HasCount(3, parse.Methods);
        Assert.IsEmpty(parse.Issues, string.Join(Environment.NewLine, parse.Issues.Select(issue => issue.Message)));
    }

    private static string Describe(IReadOnlyList<Microsoft.CodeAnalysis.Diagnostic> diagnostics)
    {
        return string.Join(Environment.NewLine, diagnostics.Select(diagnostic => diagnostic.ToString()));
    }

    private static bool IsError(Microsoft.CodeAnalysis.Diagnostic diagnostic)
    {
        return diagnostic.Severity == Microsoft.CodeAnalysis.DiagnosticSeverity.Error;
    }
}
