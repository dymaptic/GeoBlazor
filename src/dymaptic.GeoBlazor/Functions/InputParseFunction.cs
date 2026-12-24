namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.inputparsefunction">GeoBlazor Docs</a>
///     Function definition for the
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Slider/#inputParseFunction">Slider.inputParseFunction</a> property. It fires
///     each time the user modifies slider input by key entry.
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
public delegate Task<double> InputParseFunction(string value,
    InputParseFunctionType? type,
    int? index);

