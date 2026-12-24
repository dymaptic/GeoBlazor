namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.pathsnappingpropertyunit">GeoBlazor Docs</a>
///     Enumeration for PathSnappingProperties units
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PathSnappingPropertyUnit>))]
public enum PathSnappingPropertyUnit
{
#pragma warning disable CS1591
    [EnumMember(Value = "feet")]
    Feet,
    [EnumMember(Value = "meter")]
    Meter
#pragma warning restore CS1591
}