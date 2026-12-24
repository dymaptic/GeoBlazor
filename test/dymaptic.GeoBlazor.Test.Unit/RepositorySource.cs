using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Locates checked-in source files for tests that assert on the shipped TypeScript, which has no
///     runtime surface a .NET test can reach. Mirrors the directory walk <see cref="BuildTests" /> uses.
/// </summary>
internal static class RepositorySource
{
    /// <summary>
    ///     Root of the GeoBlazor repository, derived from the test assembly location
    ///     (<c>test/&lt;project&gt;/bin/&lt;config&gt;/&lt;tfm&gt;</c>).
    /// </summary>
    public static string RepositoryRoot { get; } = Path.GetFullPath(
        Path.Combine(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location)!, "../../../../../"));

    public static string CoreScriptsDirectory { get; } =
        Path.Combine(RepositoryRoot, "src", "dymaptic.GeoBlazor", "Scripts");

    public static string CoreWidgetsDirectory { get; } =
        Path.Combine(RepositoryRoot, "src", "dymaptic.GeoBlazor", "Components", "Widgets");

    /// <summary>
    ///     Reads a script, failing the test with the resolved path when it is missing rather than throwing an
    ///     <see cref="IOException" /> that hides where the lookup went wrong.
    /// </summary>
    public static string ReadScript(string directory, string fileName)
    {
        string path = Path.Combine(directory, fileName);

        if (!File.Exists(path))
        {
            Assert.Fail($"Expected to find '{fileName}' at '{path}'. " +
                "If the repository layout changed, update RepositorySource.");
        }

        return File.ReadAllText(path);
    }
}
