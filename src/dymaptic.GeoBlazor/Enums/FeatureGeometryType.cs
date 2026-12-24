// Hand-maintained: ArcGIS declares this member set on the layer's geometryType property rather than as a
// type named FeatureGeometryType, so the members and their wire literals live here and a regeneration
// defers to this file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Possible types of geometries for features in a layer or table
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<FeatureGeometryType>))]
[CodeGenerationIgnore]
public enum FeatureGeometryType
{
#pragma warning disable CS1591
    [EnumMember(Value = "point")]
    Point,
    [EnumMember(Value = "multipoint")]
    Multipoint,
    [EnumMember(Value = "polyline")]
    Polyline,
    [EnumMember(Value = "polygon")]
    Polygon,
    [EnumMember(Value = "multipatch")]
    Multipatch,
    [EnumMember(Value = "mesh")]
    Mesh
#pragma warning restore CS1591
}