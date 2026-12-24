namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.filterpredicate">GeoBlazor Docs</a>
///     A function used to filter which <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/LayerList/ListItem/">ListItem</a> objects appear in the layer list.
/// </summary>
/// <param name="item">
///     No description available.
/// </param>
public delegate Task<bool> FilterPredicate(ListItem item);

