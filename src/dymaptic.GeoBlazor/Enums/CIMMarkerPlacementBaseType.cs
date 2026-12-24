namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The implementation types of CIMMarkerPlacementBase
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<CIMMarkerPlacementBaseType>))]
[CodeGenerationIgnore]
public enum CIMMarkerPlacementBaseType
{
#pragma warning disable CS1591
    [EnumMember(Value = "c-i-m-marker-placement-on-line")]
    CIMMarkerPlacementOnLine,
    [EnumMember(Value = "c-i-m-marker-placement-at-extremities")]
    CIMMarkerPlacementAtExtremities,
    [EnumMember(Value = "c-i-m-marker-placement-at-measured-units")]
    CIMMarkerPlacementAtMeasuredUnits,
    [EnumMember(Value = "c-i-m-marker-placement-on-vertices")]
    CIMMarkerPlacementOnVertices,
    [EnumMember(Value = "c-i-m-marker-placement-at-ratio-positions")]
    CIMMarkerPlacementAtRatioPositions,
    [EnumMember(Value = "c-i-m-marker-placement-along-line-same-size")]
    CIMMarkerPlacementAlongLineSameSize,
    [EnumMember(Value = "c-i-m-marker-placement-along-line-variable-size")]
    CIMMarkerPlacementAlongLineVariableSize,
    [EnumMember(Value = "c-i-m-marker-placement-along-line-random-size")]
    CIMMarkerPlacementAlongLineRandomSize,
    [EnumMember(Value = "c-i-m-marker-placement-polygon-center")]
    CIMMarkerPlacementPolygonCenter,
    [EnumMember(Value = "c-i-m-marker-placement-inside-polygon")]
    CIMMarkerPlacementInsidePolygon
#pragma warning restore CS1591
}