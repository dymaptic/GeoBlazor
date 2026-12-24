namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.filter">GeoBlazor Docs</a>
///     The filter used when setting the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/FeatureTemplates/#filterFunction">FeatureTemplates.filterFunction</a>
///     property. It takes an object containing a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/FeatureTemplates/TemplateItem/#label">name</a>
///     property of the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/FeatureTemplates/TemplateItem/">template item</a> and returns
///     whether or not to include it.
/// </summary>
/// <param name="filterName">
///     No description available.
/// </param>
public delegate Task<bool> Filter(FilterFilterName filterName);

