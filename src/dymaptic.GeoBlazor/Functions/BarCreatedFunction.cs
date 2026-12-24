namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.barcreatedfunction">GeoBlazor Docs</a>
///     Function used to style or attach custom interaction to histogram bars. This function should be set to the
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Histogram/#barCreatedFunction">Histogram.barCreatedFunction</a> property. It fires
///     for each bar when it is created.
/// </summary>
/// <param name="index">
///     No description available.
/// </param>
/// <param name="element">
///     No description available.
/// </param>
public delegate Task BarCreatedFunction(int index,
    ElementReference element);

