namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Enumeration for the state of a slider drag event.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SliderDragEventState>))]
public enum SliderDragEventState
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "start")]
    Start,
    [EnumMember(Value = "drag")]
    Drag
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}