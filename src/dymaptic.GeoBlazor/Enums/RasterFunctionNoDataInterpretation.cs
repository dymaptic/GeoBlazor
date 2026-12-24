namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.rasterfunctionnodatainterpretation">GeoBlazor Docs</a>
///     The interpretation of no data values in the raster dataset.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<RasterFunctionNoDataInterpretation>))]
public enum RasterFunctionNoDataInterpretation
{
#pragma warning disable CS1591
    [EnumMember(Value = "match-any")]
    MatchAny,
    [EnumMember(Value = "match-all")]
    MatchAll
#pragma warning restore CS1591
}