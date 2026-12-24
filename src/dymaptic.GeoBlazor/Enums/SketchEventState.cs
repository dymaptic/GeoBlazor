namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The possible states of the <see cref="SketchEvent"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SketchEventState>))]
public enum SketchEventState
{
#pragma warning disable CS1591
    [EnumMember(Value = "start")]
    Start,
    [EnumMember(Value = "active")]
    Active,
    [EnumMember(Value = "complete")]
    Complete,
    [EnumMember(Value = "cancel")]
    Cancel
#pragma warning restore CS1591
}