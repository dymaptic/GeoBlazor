namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.datalinecreatedfunction">GeoBlazor Docs</a>
///     Function used to style <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Histogram/#dataLines">Histogram.dataLines</a>. This function should be set to the
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Histogram/#dataLineCreatedFunction">Histogram.dataLineCreatedFunction</a> property. It fires
///     when each data line is created.
/// </summary>
/// <param name="lineElement">
///     No description available.
/// </param>
/// <param name="labelElement">
///     No description available.
/// </param>
/// <param name="index">
///     No description available.
/// </param>
public delegate Task DataLineCreatedFunction(ElementReference lineElement,
    ElementReference? labelElement,
    int? index);

