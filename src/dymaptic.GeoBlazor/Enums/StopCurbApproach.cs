namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Directions a vehicle may arrive at and depart a stop.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<StopCurbApproach>))]
public enum StopCurbApproach
{
#pragma warning disable CS1591
    [EnumMember(Value = "either-side-of-vehicle")]
    EitherSideOfVehicle,
    [EnumMember(Value = "right-side-of-vehicle")]
    RightSideOfVehicle,
    [EnumMember(Value = "left-side-of-vehicle")]
    LeftSideOfVehicle,
    [EnumMember(Value = "no-u-turn")]
    NoUTurn
#pragma warning restore CS1591
}