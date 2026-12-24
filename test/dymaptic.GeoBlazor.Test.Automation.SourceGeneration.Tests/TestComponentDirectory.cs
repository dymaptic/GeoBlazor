using System.Reflection;
using System.Text.RegularExpressions;


namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration.Tests;

/// <summary>
///     Locates the real test components the generator reads at build time, so a test can prove the generator accounts
///     for every test the shipped files declare.
/// </summary>
internal static class TestComponentDirectory
{
    public static string Path { get; } = Find();

    public static (string Path, string Text) Read(string fileName)
    {
        string path = System.IO.Path.Combine(Path, fileName);

        return (path, File.ReadAllText(path));
    }

    public static IEnumerable<string> Files()
    {
        return Directory.GetFiles(Path)
            .Where(file => file.EndsWith(".razor", StringComparison.OrdinalIgnoreCase)
                || file.EndsWith(".cs", StringComparison.OrdinalIgnoreCase))
            .OrderBy(file => file, StringComparer.Ordinal);
    }

    public static int CountTestMethodAttributes(string source)
    {
        return Regex.Matches(source, @"\[TestMethod\]").Count;
    }

    private static string Find()
    {
        string assemblyDirectory = System.IO.Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location)!;
        string candidate = System.IO.Path.GetFullPath(System.IO.Path.Combine(assemblyDirectory, "..", "..", "..",
            "..", "..", "test", "dymaptic.GeoBlazor.Test.Blazor.Shared", "Components"));

        if (!Directory.Exists(candidate))
        {
            throw new DirectoryNotFoundException(
                $"Could not find the shared test components beside the test assembly at '{candidate}'.");
        }

        return candidate;
    }
}
