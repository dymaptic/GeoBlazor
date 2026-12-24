namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Guards directory ignore rules against forms that make Git walk every generated file.
/// </summary>
[TestClass]
public sealed class GitIgnoreTests
{
    [TestMethod]
    [DataRow("node_modules/", "node_modules/**/*")]
    [DataRow("/src/dymaptic.GeoBlazor/wwwroot/js/", "/src/dymaptic.GeoBlazor/wwwroot/js/**/*")]
    [DataRow("/src/dymaptic.GeoBlazor/Documentation/", "/src/dymaptic.GeoBlazor/Documentation/**/*")]
    public void GeneratedDirectoriesUsePruningPatterns(string directoryPattern, string recursivePattern)
    {
        string path = Path.Combine(RepositorySource.RepositoryRoot, ".gitignore");
        string[] patterns = File.ReadAllLines(path);

        CollectionAssert.Contains(patterns, directoryPattern);
        CollectionAssert.DoesNotContain(patterns, recursivePattern);
    }
}
