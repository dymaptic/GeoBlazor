namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.fetchfeatureinfofunction">GeoBlazor Docs</a>
///     Function definition for the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/WMSLayer/#fetchFeatureInfoFunction">fetchFeatureInfoFunction</a> property.
/// </summary>
/// <param name="query">
///     No description available.
/// </param>
public delegate Task<Graphic[]> FetchFeatureInfoFunction(Dictionary<string, string> query);

