using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.Text;


namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration.Tests;

/// <summary>
///     Runs <see cref="GenerateTests"/> the way the compiler does and hands back what it produced, so a test can assert
///     on emitted tests and reported diagnostics rather than on the generator's internals.
/// </summary>
internal static class GeneratorHarness
{
    public static GeneratorRun Run(params (string Path, string Text)[] files)
    {
        AdditionalText[] additionalTexts = files
            .Select(file => (AdditionalText)new TextFile(file.Path, SourceText.From(file.Text)))
            .ToArray();

        GeneratorDriver driver = CSharpGeneratorDriver.Create(new GenerateTests());
        driver = driver.AddAdditionalTexts([.. additionalTexts]);
        driver = driver.RunGeneratorsAndUpdateCompilation(CSharpCompilation.Create("TestAutomation"), out _, out _);

        GeneratorDriverRunResult result = driver.GetRunResult();

        Dictionary<string, string> sources = result.GeneratedTrees
            .ToDictionary(tree => Path.GetFileName(tree.FilePath), tree => tree.ToString());

        Diagnostic[] diagnostics = result.Results
            .SelectMany(runResult => runResult.Diagnostics)
            .ToArray();

        return new GeneratorRun(sources, diagnostics);
    }
}

/// <summary>
///     The generated sources and diagnostics from one run of the generator.
/// </summary>
internal sealed record GeneratorRun(IReadOnlyDictionary<string, string> Sources, IReadOnlyList<Diagnostic> Diagnostics)
{
    public string SingleSource(string fileName)
    {
        Assert.IsTrue(Sources.TryGetValue(fileName, out string? source),
            $"Expected a generated '{fileName}'. Generated: {string.Join(", ", Sources.Keys)}");

        return source!;
    }
}

/// <summary>
///     An additional file supplied to the generator, standing in for the file the test project adds by glob.
/// </summary>
internal sealed class TextFile(string path, SourceText text) : AdditionalText
{
    public override string Path => path;

    public override SourceText GetText(CancellationToken cancellationToken = default)
    {
        return text;
    }
}
