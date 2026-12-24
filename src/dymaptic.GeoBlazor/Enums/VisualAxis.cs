namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Only applicable when working in a SceneView. Defines the axis the size visual variable should be applied to when rendering features with an ObjectSymbol3DLayer. See the local scene sample for an example of this.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<VisualAxis>))]
public enum VisualAxis
{
#pragma warning disable CS1591
    [EnumMember(Value = "width")]
    Width,
    [EnumMember(Value = "depth")]
    Depth,
    [EnumMember(Value = "height")]
    Height,
    [EnumMember(Value = "width-and-depth")]
    WidthAndDepth,
    [EnumMember(Value = "all")]
    All
#pragma warning restore CS1591
}