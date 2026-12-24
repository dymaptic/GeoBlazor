namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.sliderlabelformatter">GeoBlazor Docs</a>
///     Function for the LabelFormatter property of the SliderWidget type.
/// </summary>
/// <param name="value">
///     No description available.
/// </param>
/// <param name="type">
///     No description available.
/// </param>
public delegate Task<string?> SliderLabelFormatter(double value,
    SliderLabelFormatterType type);

