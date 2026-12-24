namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The state of the drag in a <see cref="SliderThumbDragEvent"/>.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SliderThumbDragState>))]
public enum SliderThumbDragState
{
#pragma warning disable 1591
    [EnumMember(Value = "drag")]
    Drag,
    [EnumMember(Value = "start")]
    Start,
    [EnumMember(Value = "stop")]
    Stop
#pragma warning restore 1591
}