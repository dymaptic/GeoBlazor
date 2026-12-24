namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The current tool in the <see cref="SketchEvent"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SketchEventTool>))]
public enum SketchEventTool
{
#pragma warning disable CS1591
    [EnumMember(Value = "point")]
    Point,
    [EnumMember(Value = "polyline")]
    Polyline,
    [EnumMember(Value = "polygon")]
    Polygon,
    [EnumMember(Value = "rectangle")]
    Rectangle,
    [EnumMember(Value = "circle")]
    Circle,
    [EnumMember(Value = "move")]
    Move,
    [EnumMember(Value = "reshape")]
    Reshape,
    [EnumMember(Value = "transform")]
    Transform
#pragma warning restore CS1591
}