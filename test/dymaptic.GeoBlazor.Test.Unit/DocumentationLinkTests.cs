using dymaptic.GeoBlazor.Components;
using System.Text.RegularExpressions;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Every "GeoBlazor Docs" anchor in a shipped XML doc comment points at
///     <c>https://geoblazor.com/docs/api/{namespace}.{type}</c>. The docs site publishes one page per public type,
///     named by DefaultDocumentation's <c>FullName</c> file name and served as the lowercased slug, so a slug that
///     names no type in this assembly is a dead link on whatever page carries it. Nothing else notices one: the
///     anchor is text, and the code around it still compiles.
/// </summary>
/// <remarks>
///     The three anchors that prompted this test named the ArcGIS member each enum backs — <c>activetool</c>,
///     <c>shading</c>, <c>availablecreatetools</c> — instead of the enum itself, which is <c>MeasurementTool</c>,
///     <c>MeshShading</c> and <c>AvailableCreateTool</c>. Those three are the only enums the generator does not
///     re-emit: a <c>PropertiesWithCustomTypes</c> rule retypes <c>MeasurementWidget.ActiveTool</c>,
///     <c>MeshComponent.Shading</c> and <c>SketchWidget.AvailableCreateTools</c> to them, so no component exists
///     under those names and no regeneration ever rewrites their summaries.
/// </remarks>
[TestClass]
public class DocumentationLinkTests
{
    /// <summary>
    ///     The type portion of a current-host API link. Member links append <c>#{type}.{member}-property</c>, which
    ///     this stops before, because the docs site resolves the page from the type alone.
    /// </summary>
    private static readonly Regex ApiLinkRegex =
        new(@"https://(?:www\.)?geoblazor\.com/docs/api/(?<slug>[A-Za-z0-9_.]+)", RegexOptions.Compiled);

    [TestMethod]
    public void EveryGeoBlazorDocsAnchorNamesATypeTheLibraryDeclares()
    {
        string libraryDirectory = Path.Combine(RepositorySource.RepositoryRoot, "src", "dymaptic.GeoBlazor");

        // The assembly is the authority on what has a page: DefaultDocumentation runs over the built public
        // surface, not over the sources, so a type declared here is exactly a page the site will publish. A
        // generic type's runtime name carries its arity (`WaitOptions`1`); the link the generator writes names the
        // type without it, so the arity is dropped on both sides of the comparison.
        HashSet<string> typeSlugs = typeof(MapComponent).Assembly.GetTypes()
            .Where(type => type.Namespace is not null)
            .Select(type => $"{type.Namespace}.{type.Name.Split('`')[0]}".ToLowerInvariant())
            .ToHashSet(StringComparer.Ordinal);

        List<string> offenders = [];

        foreach (string file in Directory.EnumerateFiles(libraryDirectory, "*.cs", SearchOption.AllDirectories))
        {
            string text = File.ReadAllText(file);

            foreach (Match match in ApiLinkRegex.Matches(text))
            {
                string slug = match.Groups["slug"].Value;

                if (!typeSlugs.Contains(slug))
                {
                    string relativePath = Path.GetRelativePath(RepositorySource.RepositoryRoot, file);

                    offenders.Add($"{relativePath}: {slug}");
                }
            }
        }

        Assert.IsEmpty(offenders,
            "These doc anchors link to an API page the docs site never publishes, so the link 404s. Name the C# "
            + $"type, not the ArcGIS member it backs: {string.Join("; ", offenders)}");
    }
}
