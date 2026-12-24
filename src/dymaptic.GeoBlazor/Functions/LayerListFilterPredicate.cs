namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.layerlistfilterpredicate">GeoBlazor Docs</a>
///     The content displayed in the ListItem panel.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-LayerList-ListItemPanel.html#LayerListItemPanelContent">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="item">
///     No description available.
/// </param>
public delegate Task LayerListFilterPredicate(ListItem item);