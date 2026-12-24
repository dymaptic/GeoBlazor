namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.labelformatfunction">GeoBlazor Docs</a>
///     Function used to format labels. This function should be set to the
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Slider/#labelFormatFunction">Slider.labelFormatFunction</a> property. It fires
///     each time a label is created or updated on the slider.
/// </summary>
/// <param name="value">
///     No description available.
/// </param>
/// <param name="type">
///     No description available.
/// </param>
/// <param name="index">
///     No description available.
/// </param>
public delegate Task<string> LabelFormatFunction(double value,
    SliderFormatType? type,
    int? index);

