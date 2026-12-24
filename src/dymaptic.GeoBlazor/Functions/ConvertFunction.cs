namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.convertfunction">GeoBlazor Docs</a>
///     A user-provided function that converts a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/Point/">Point</a> into a
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/types/#Position">Position</a>. This function may
///     be necessary to provide as part of <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/types/#ConversionInfo">ConversionInfo</a>
///     when creating a custom <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/CoordinateConversion/support/Format/">Format</a>.
/// </summary>
/// <param name="point">
///     No description available.
/// </param>
public delegate Task<CoordinateConversionPosition> ConvertFunction(Point point);

