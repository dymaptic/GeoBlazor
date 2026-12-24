namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Options for the directional layout of the <see cref="SketchWidget"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SketchWidgetLayout>))]
public enum SketchWidgetLayout
{
#pragma warning disable CS1591
    [EnumMember(Value = "vertical")]
    Vertical,
    [EnumMember(Value = "horizontal")]
    Horizontal
#pragma warning restore CS1591
}