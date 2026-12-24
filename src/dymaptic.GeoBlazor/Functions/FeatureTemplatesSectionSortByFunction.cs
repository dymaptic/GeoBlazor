namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.featuretemplatessectionsortbyfunction">GeoBlazor Docs</a>
///     Function for the SectionSortByFunction property of the FeatureTemplatesWidget type.
/// </summary>
/// <param name="sections">
///     No description available.
/// </param>
public delegate Task<ITemplateSection[]> FeatureTemplatesSectionSortByFunction(IReadOnlyCollection<ITemplateSection> sections);

