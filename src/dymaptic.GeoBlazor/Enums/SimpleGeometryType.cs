// Hand-maintained: ArcGIS 5.x declares the geometry types a GeoJSON, OGC, Stream, or WFS layer reports as
// an inline union rather than as a type named SimpleGeometryType, so the members and their wire literals
// live here and a regeneration defers to this file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.simplegeometrytype">GeoBlazor Docs</a>
///     Enumeration for SimpleGeometryType
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SimpleGeometryType>))]
[CodeGenerationIgnore]
public enum SimpleGeometryType
{
#pragma warning disable CS1591
    [EnumMember(Value = "point")]
    Point,
    [EnumMember(Value = "polygon")]
    Polygon,
    [EnumMember(Value = "polyline")]
    Polyline,
    [EnumMember(Value = "multipoint")]
    Multipoint
#pragma warning restore CS1591
}