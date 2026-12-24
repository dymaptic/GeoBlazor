namespace dymaptic.GeoBlazor.Enums;

/// <summary>
/// Defines specific locations on the time slider where thumbs will snap to when manipulated. If unspecified, ten evenly spaced stops will be added.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<TimeSliderStopsType>))]
public enum TimeSliderStopsType
{
#pragma warning disable CS1591
    [EnumMember(Value = "stops-by-dates")]
    StopsByDates,
    [EnumMember(Value = "stops-by-count")]
    StopsByCount,
    [EnumMember(Value = "stops-by-interval")]
    StopsByInterval
#pragma warning restore CS1591
}