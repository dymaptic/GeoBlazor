namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The state of the SketchWidget.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SketchWidgetState>))]
public enum SketchWidgetState
{
#pragma warning disable CS1591
    [EnumMember(Value = "ready")]
    Ready,
    [EnumMember(Value = "disabled")]
    Disabled,
    [EnumMember(Value = "active")]
    Active
#pragma warning restore CS1591
}