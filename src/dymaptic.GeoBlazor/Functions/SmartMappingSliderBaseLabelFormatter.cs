namespace dymaptic.GeoBlazor.Functions;
/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.smartmappingsliderbaselabelformatter">GeoBlazor Docs</a>
///     
/// </summary>
/// <param name="value">
///     
/// </param>
/// <param name="type">
///     
/// </param>
/// <param name="index">
///     
/// </param>
public delegate Task<string> SmartMappingSliderBaseLabelFormatter(double value,
    SmartMappingSliderBaseLabelFormatterType? type,
    int? index);