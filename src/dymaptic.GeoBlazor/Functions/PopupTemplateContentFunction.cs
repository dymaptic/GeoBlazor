namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.popuptemplatecontentfunction">GeoBlazor Docs</a>
///     param event - The event that contains the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/Graphic/">Graphic</a> used to represent the feature.
///     since 5.0
/// </summary>
/// <param name="event">
///     No description available.
/// </param>
public delegate Task<IPopupTemplateContentFunctionValue> PopupTemplateContentFunction(PopupTemplateCreatorEvent @event);

