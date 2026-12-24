namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.featuretemplatestemplatesortbyfunction">GeoBlazor Docs</a>
///     Function for the TemplateSortByFunction property of the FeatureTemplatesWidget type.
/// </summary>
/// <param name="templates">
///     No description available.
/// </param>
public delegate Task<TemplateListItem[]> FeatureTemplatesTemplateSortByFunction(IReadOnlyCollection<TemplateListItem> templates);

