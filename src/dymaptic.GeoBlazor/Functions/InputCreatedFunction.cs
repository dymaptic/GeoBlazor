namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.inputcreatedfunction">GeoBlazor Docs</a>
///     Function that executes each time an input element is created. It allows the developer to validate
///     a user's manually entered slider thumb values. This function should be set to the
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Slider/#inputCreatedFunction">Slider.inputCreatedFunction</a> property.
/// </summary>
/// <param name="inputElement">
///     No description available.
/// </param>
/// <param name="type">
///     No description available.
/// </param>
/// <param name="thumbIndex">
///     No description available.
/// </param>
public delegate Task InputCreatedFunction(ElementReference inputElement,
    SliderInputType type,
    int? thumbIndex);

