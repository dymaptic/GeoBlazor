using dymaptic.GeoBlazor.Components;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Every long-form Markdown page is merged into the API page for the public type it names. The docs Compiler
///     fails the release when a page has no matching public type, so the repository's own test suite guards the
///     same invariant before the release runs.
/// </summary>
[TestClass]
public class LongFormDocumentationTests
{
    [TestMethod]
    public void EveryLongFormPageNamesAPublicTypeInTheLibrary()
    {
        string libraryDirectory = Path.Combine(RepositorySource.RepositoryRoot, "src", "dymaptic.GeoBlazor");
        string longFormDirectory = Path.Combine(libraryDirectory, "LongForm");
        Assert.IsTrue(Directory.Exists(longFormDirectory), $"Expected the long-form pages at '{longFormDirectory}'.");

        // The assembly is the authority on what the docs site publishes. A generic type's runtime name carries its
        // arity, while the page is named without it, so the arity is dropped on both sides of the comparison.
        HashSet<string> publicTypeNames = typeof(MapComponent).Assembly.GetTypes()
            .Where(type => type.IsPublic && type.Namespace is not null)
            .Select(type => $"{type.Namespace}.{type.Name.Split('`')[0]}")
            .ToHashSet(StringComparer.Ordinal);

        List<string> offenders = Directory.GetFiles(longFormDirectory, "*.md")
            .Select(path => Path.GetFileNameWithoutExtension(path))
            .Where(fileName => !publicTypeNames.Contains(fileName))
            .OrderBy(fileName => fileName, StringComparer.Ordinal)
            .ToList();

        Assert.IsEmpty(offenders,
            "These long-form pages name no public type in the library, so the docs Compiler rejects them: "
            + string.Join(", ", offenders));
    }
}
