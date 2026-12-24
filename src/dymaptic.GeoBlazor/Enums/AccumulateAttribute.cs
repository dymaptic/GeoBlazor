namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Accumulated units for <see cref="RouteParameters.AccumulateAttributes"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<AccumulateAttribute>))]
public enum AccumulateAttribute
{
#pragma warning disable CS1591
    [EnumMember(Value = "kilometers")]
    Kilometers,
    [EnumMember(Value = "miles")]
    Miles,
    [EnumMember(Value = "minutes")]
    Minutes,
    [EnumMember(Value = "travel-time")]
    TravelTime,
    [EnumMember(Value = "truck-minutes")]
    TruckMinutes,
    [EnumMember(Value = "truck-travel-time")]
    TruckTravelTime,
    [EnumMember(Value = "walk-time")]
    WalkTime,
    [EnumMember(Value = "string")]
    String
#pragma warning restore CS1591
}