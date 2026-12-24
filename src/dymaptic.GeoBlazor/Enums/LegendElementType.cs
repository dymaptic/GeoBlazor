namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.legendelementtype">GeoBlazor Docs</a>
///     The type of legend element.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<LegendElementType>))]
public enum LegendElementType
{
#pragma warning disable CS1591
    [EnumMember(Value = "symbol-table")]
    SymbolTable,
    [EnumMember(Value = "color-ramp")]
    ColorRamp,
    [EnumMember(Value = "stretch-ramp")]
    StretchRamp,
    [EnumMember(Value = "heatmap-ramp")]
    HeatmapRamp,
    [EnumMember(Value = "opacity-ramp")]
    OpacityRamp,
    [EnumMember(Value = "relationship-ramp")]
    RelationshipRamp,
    [EnumMember(Value = "univariate-color-size-ramp")]
    UnivariateColorSizeRamp,
    [EnumMember(Value = "size-ramp")]
    SizeRamp,
    [EnumMember(Value = "pie-chart-ramp")]
    PieChartRamp
#pragma warning restore CS1591
}