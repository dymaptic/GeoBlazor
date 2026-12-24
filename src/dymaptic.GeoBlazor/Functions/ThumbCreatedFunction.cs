namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.thumbcreatedfunction">GeoBlazor Docs</a>
///     Function that executes each time a thumb is created on the slider. This function should be set to the
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Slider/#thumbCreatedFunction">Slider.thumbCreatedFunction</a> property.
/// </summary>
/// <param name="index">
///     No description available.
/// </param>
/// <param name="value">
///     No description available.
/// </param>
/// <param name="thumbElement">
///     No description available.
/// </param>
/// <param name="labelElement">
///     No description available.
/// </param>
public delegate Task ThumbCreatedFunction(int index,
    double value,
    ElementReference thumbElement,
    ElementReference? labelElement);

