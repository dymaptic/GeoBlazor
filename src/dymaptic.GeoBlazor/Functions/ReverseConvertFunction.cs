namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.reverseconvertfunction">GeoBlazor Docs</a>
///     A user-provided function that converts a coordinate string into a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/Point/">Point</a>.
///     This function may be necessary to provide as part of <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/types/#ConversionInfo">ConversionInfo</a>
///     when creating a custom <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/CoordinateConversion/support/Format/">Format</a>.
/// </summary>
/// <param name="coordinate">
///     No description available.
/// </param>
public delegate Task<Point> ReverseConvertFunction(string coordinate);

