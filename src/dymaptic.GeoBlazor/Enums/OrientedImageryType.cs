// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS 5.x declares
// OrientedImageryLayer.orientedImageryType as an inline union rather than as a type named
// OrientedImageryType, so the exact wire literal is pinned on each member here and nowhere else.
// [CodeGenerationIgnore] is what keeps a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Enum that defines the imagery type used in the particular Oriented Imagery Layer.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-OrientedImageryLayer.html#orientedImageryType">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<OrientedImageryType>))]
[CodeGenerationIgnore]
public enum OrientedImageryType
{
#pragma warning disable CS1591
    [EnumMember(Value = "horizontal")]
    Horizontal,
    [EnumMember(Value = "nadir")]
    Nadir,
    [EnumMember(Value = "oblique")]
    Oblique,
    [EnumMember(Value = "360")]
    ThreeHundredSixty,
    [EnumMember(Value = "inspection")]
    Inspection
#pragma warning restore CS1591
}