namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The type of event in a <see cref="DirectionsString"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<DirectionEventType>))]
public enum DirectionEventType
{
#pragma warning disable CS1591
    [EnumMember(Value = "alt-name")]
    AltName,
    [EnumMember(Value = "arrive")]
    Arrive,
    [EnumMember(Value = "branch")]
    Branch,
    [EnumMember(Value = "cross-street")]
    CrossStreet,
    [EnumMember(Value = "cumulative-length")]
    CumulativeLength,
    [EnumMember(Value = "depart")]
    Depart,
    [EnumMember(Value = "estimated-arrival-time")]
    EstimatedArrivalTime,
    [EnumMember(Value = "exit")]
    Exit,
    [EnumMember(Value = "general")]
    General,
    [EnumMember(Value = "length")]
    Length,
    [EnumMember(Value = "service-time")]
    ServiceTime,
    [EnumMember(Value = "street-name")]
    StreetName,
    [EnumMember(Value = "summary")]
    Summary,
    [EnumMember(Value = "time")]
    Time,
    [EnumMember(Value = "time-window")]
    TimeWindow,
    [EnumMember(Value = "toward")]
    Toward,
    [EnumMember(Value = "violation-time")]
    ViolationTime,
    [EnumMember(Value = "wait-time")]
    WaitTime
#pragma warning restore CS1591
}