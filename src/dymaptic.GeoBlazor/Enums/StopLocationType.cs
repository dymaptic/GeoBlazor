namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Possible stop types along a route.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<StopLocationType>))]
public enum StopLocationType
{
#pragma warning disable CS1591
    [EnumMember(Value = "stop")]
    Stop,
    [EnumMember(Value = "waypoint")]
    Waypoint,
    [EnumMember(Value = "break")]
    Break
#pragma warning restore CS1591
}