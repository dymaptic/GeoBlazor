namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.popuptemplatecontentcreatorfunction">GeoBlazor Docs</a>
///     The function that is called to create the custom content element.
/// </summary>
/// <param name="event">
///     No description available.
/// </param>
public delegate Task<IPopupTemplateContentCreatorFunctionValue> PopupTemplateContentCreatorFunction(PopupTemplateCreatorEvent @event);

