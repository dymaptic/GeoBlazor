// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS declares no type
// named DrawingTool, so the exact wire literal is pinned on each member here and nowhere else.
// [CodeGenerationIgnore] is what keeps a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.drawingtool">GeoBlazor Docs</a>
///     Name of the default drawing tool defined for the template to create a feature.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<DrawingTool>))]
[CodeGenerationIgnore]
public enum DrawingTool
{
#pragma warning disable CS1591
    [EnumMember(Value = "auto-complete-polygon")]
    AutoCompletePolygon,
    [EnumMember(Value = "circle")]
    Circle,
    [EnumMember(Value = "ellipse")]
    Ellipse,
    [EnumMember(Value = "freehand")]
    Freehand,
    [EnumMember(Value = "line")]
    Line,
    [EnumMember(Value = "none")]
    None,
    [EnumMember(Value = "point")]
    Point,
    [EnumMember(Value = "polygon")]
    Polygon,
    [EnumMember(Value = "rectangle")]
    Rectangle,
    [EnumMember(Value = "arrow")]
    Arrow,
    [EnumMember(Value = "triangle")]
    Triangle,
    [EnumMember(Value = "left-arrow")]
    LeftArrow,
    [EnumMember(Value = "right-arrow")]
    RightArrow,
    [EnumMember(Value = "up-arrow")]
    UpArrow,
    [EnumMember(Value = "down-arrow")]
    DownArrow
#pragma warning restore CS1591
}