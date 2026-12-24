namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The linear units to use for calculating a query buffer distance.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<QueryUnits>))]
public enum QueryUnits
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "feet")]
    Feet,
    [EnumMember(Value = "miles")]
    Miles,
    [EnumMember(Value = "nautical-miles")]
    NauticalMiles,
    [EnumMember(Value = "us-nautical-miles")]
    UsNauticalMiles,
    [EnumMember(Value = "meters")]
    Meters,
    [EnumMember(Value = "kilometers")]
    Kilometers
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}