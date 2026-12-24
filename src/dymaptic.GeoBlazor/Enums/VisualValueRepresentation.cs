namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Specifies how to apply the data value when mapping real-world sizes.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<VisualValueRepresentation>))]
public enum VisualValueRepresentation
{
#pragma warning disable CS1591
    [EnumMember(Value = "radius")]
    Radius,
    [EnumMember(Value = "diameter")]
    Diameter,
    [EnumMember(Value = "area")]
    Area,
    [EnumMember(Value = "width")]
    Width,
    [EnumMember(Value = "distance")]
    Distance
#pragma warning restore CS1591
}