namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Specifies how to apply the data value when mapping real-world sizes.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<VisualValueUnit>))]
public enum VisualValueUnit
{
#pragma warning disable CS1591
    [EnumMember(Value = "unknown")]
    Unknown,
    [EnumMember(Value = "inches")]
    Inches,
    [EnumMember(Value = "feet")]
    Feet,
    [EnumMember(Value = "yards")]
    Yards,
    [EnumMember(Value = "miles")]
    Miles,
    [EnumMember(Value = "nautical-miles")]
    NauticalMiles,
    [EnumMember(Value = "millimeters")]
    Millimeters,
    [EnumMember(Value = "centimeters")]
    Centimeters,
    [EnumMember(Value = "decimeters")]
    Decimeters,
    [EnumMember(Value = "meters")]
    Meters,
    [EnumMember(Value = "kilometers")]
    Kilometers,
    [EnumMember(Value = "decimal-degrees")]
    DecimalDegrees
#pragma warning restore CS1591
}