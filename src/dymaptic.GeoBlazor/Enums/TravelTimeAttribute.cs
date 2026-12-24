namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Indicates the time-based cost attribute for reporting directions.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<TravelTimeAttribute>))]
public enum TravelTimeAttribute
{
#pragma warning disable CS1591
    [EnumMember(Value = "minutes")]
    Minutes,
    [EnumMember(Value = "travel-time")]
    TravelTime,
    [EnumMember(Value = "truck-minutes")]
    TruckMinutes,
    [EnumMember(Value = "truck-travel-time")]
    TruckTravelTime,
    [EnumMember(Value = "walk-time")]
    WalkTime
#pragma warning restore CS1591
}