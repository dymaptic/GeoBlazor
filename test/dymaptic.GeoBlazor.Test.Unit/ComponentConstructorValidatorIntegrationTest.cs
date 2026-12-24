using dymaptic.GeoBlazor.Components.Layers;
using Microsoft.AspNetCore.Components;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.Diagnostics;
using Microsoft.Extensions.DependencyInjection;
using System.Collections.Immutable;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Integration test to verify the ComponentConstructorValidator analyzer is properly
///     available to the Core assembly through the shared internal Analyzers project.
///     Analyzer flow: dymaptic.GeoBlazor.Analyzers.Internal -> Core.SourceGenerator -> Core
///     Note: Full analyzer tests are in Core.Test.Unit - this only validates integration.
/// </summary>
[TestClass]
public class ComponentConstructorValidatorIntegrationTest
{
    [TestMethod]
    public async Task AnalyzerIntegration_ShouldDetectMissingActivatorUtilitiesConstructor()
    {
        // Arrange
        string testCode = CreateTestComponent(false);

        // Act
        ImmutableArray<Diagnostic> diagnostics = await RunAnalyzerAsync(testCode);

        // Assert
        Assert.IsTrue(diagnostics.Any(d => d.Id == AnalyzerDiagnosticId),
            $"Expected {AnalyzerDiagnosticId} diagnostic was not triggered - analyzer integration failed.");
    }

    [TestMethod]
    public async Task AnalyzerIntegration_ShouldAcceptProperlyAttributedConstructor()
    {
        // Arrange
        string testCode = CreateTestComponent(true);

        // Act
        ImmutableArray<Diagnostic> diagnostics = await RunAnalyzerAsync(testCode);

        // Assert
        Assert.IsFalse(diagnostics.Any(d => d.Id == AnalyzerDiagnosticId),
            $"Analyzer should not trigger {AnalyzerDiagnosticId} when [ActivatorUtilitiesConstructor] is present");
    }

    // Asserts that deeper inheritance also triggers the analyzer
    [TestMethod]
    public async Task LayerSubclass_ShouldDetectMissingActivatorUtilitiesConstructor()
    {
        string testLayerCode = """
                                  using dymaptic.GeoBlazor.Enums;
                                  using dymaptic.GeoBlazor.Interfaces;
                                  using dymaptic.GeoBlazor.Components.Layers;

                                  namespace dymaptic.GeoBlazor.Test.Unit;

                                  public class TestLayer : Layer,
                                      IBlendLayer,
                                      IFeatureEffectLayer,
                                      IFeatureSetLayer,
                                      IFeatureTableWidgetLayers,
                                      IScaleRangeLayer
                                  {
                                      public TestLayer() { }

                                      public TestLayer(string param)
                                      {
                                      }

                                      public override LayerType Type => (LayerType)10000;
                                  }
                                  """;

        // Act
        ImmutableArray<Diagnostic> diagnostics = await RunAnalyzerAsync(testLayerCode);

        // Assert
        Assert.IsTrue(diagnostics.Any(d => d.Id == AnalyzerDiagnosticId),
            $"Expected {AnalyzerDiagnosticId} diagnostic for a Layer subclass was not triggered - analyzer integration failed.");
    }

    private const string AnalyzerDiagnosticId = "GeoBlazor_AUC";
    private const string AnalyzerTypeName = "ComponentConstructorValidator";


    #region Helper Methods

    private static string CreateTestComponent(bool withAttribute)
    {
        string attribute = withAttribute ? "[ActivatorUtilitiesConstructor]" : "";

        return $$"""
                 using System;
                 using System.Threading.Tasks;
                 using Microsoft.AspNetCore.Components;
                 using Microsoft.Extensions.DependencyInjection;

                 namespace TestNamespace;

                 public abstract class MapComponent : ComponentBase
                 {
                     public bool AllowRender { get; set; }
                     public virtual Task RegisterChildComponent(MapComponent child) => Task.CompletedTask;
                 }

                 public class TestComponent : MapComponent
                 {
                     {{attribute}}
                     public TestComponent() { }

                     public TestComponent(string param)
                     {
                         AllowRender = false;
                     }
                 }
                 """;
    }

    private async Task<ImmutableArray<Diagnostic>> RunAnalyzerAsync(string sourceCode)
    {
        DiagnosticAnalyzer analyzer = LoadAnalyzer();
        CSharpCompilation compilation = CreateCompilation(sourceCode);

        CompilationWithAnalyzers compilationWithAnalyzers = compilation.WithAnalyzers([analyzer]);

        return await compilationWithAnalyzers.GetAnalyzerDiagnosticsAsync();
    }

    private DiagnosticAnalyzer LoadAnalyzer()
    {
        Assembly analyzerAssembly = LoadAnalyzerAssembly();

        Type? analyzerType = analyzerAssembly
            .GetTypes()
            .FirstOrDefault(t => t.Name == AnalyzerTypeName);

        if (analyzerType == null)
        {
            Assert.Inconclusive($"{AnalyzerTypeName} not found in analyzer assembly.");
        }

        return (DiagnosticAnalyzer)Activator.CreateInstance(analyzerType)!;
    }

    private Assembly LoadAnalyzerAssembly()
    {
        string[] possiblePaths = GetAnalyzerAssemblyPaths();

        string? existingPath = possiblePaths.FirstOrDefault(File.Exists);

        if (existingPath == null)
        {
            Assert.Inconclusive($"Analyzer assembly not found.\nSearched:\n{string.Join("\n", possiblePaths)}");
        }

        return Assembly.LoadFrom(existingPath);
    }

    private string[] GetAnalyzerAssemblyPaths()
    {
        string testAssemblyLocation = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location)!;
        string repoRoot = Path.GetFullPath(Path.Combine(testAssemblyLocation, "..", "..", "..", "..", ".."));
#if DEBUG
        var config = "Debug";
#else
        string config = "Release";
#endif

        return
        [
            // dymaptic.GeoBlazor.Analyzers.Internal (where ComponentConstructorValidator now lives)
            Path.Combine(repoRoot, "src", "dymaptic.GeoBlazor.Analyzers.Internal",
                "bin", config, "netstandard2.0", "dymaptic.GeoBlazor.Analyzers.Internal.dll")
        ];
    }

    private static CSharpCompilation CreateCompilation(string sourceCode)
    {
        SyntaxTree tree = CSharpSyntaxTree.ParseText(sourceCode);

        PortableExecutableReference[] references = new[]
            {
                typeof(object).Assembly, // System.Runtime
                typeof(Console).Assembly, // System.Console
                typeof(ComponentBase).Assembly, // Microsoft.AspNetCore.Components
                typeof(ActivatorUtilitiesConstructorAttribute).Assembly, // Microsoft.Extensions.DependencyInjection
                Assembly.Load("System.Runtime"), Assembly.Load("netstandard"),
                typeof(Layer).Assembly // dymaptic.GeoBlazor
            }
            .Select(a => MetadataReference.CreateFromFile(a.Location))
            .ToArray();

        return CSharpCompilation.Create("TestAssembly",
            [tree],
            references,
            new CSharpCompilationOptions(OutputKind.DynamicallyLinkedLibrary));
    }

    #endregion
}