namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Point Barrier restriction types
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PolygonBarrierType>))]
public enum PolygonBarrierType
{
#pragma warning disable CS1591
    [EnumMember(Value = "restriction")]
    Restriction,
    [EnumMember(Value = "scaled-cost")]
    ScaledCost
#pragma warning restore CS1591
}