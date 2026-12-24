namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Specifies the type of <see cref="dymaptic.GeoBlazor.Events.ToolEventInfo"/> for each sub-class.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ToolEventInfoType>))]
public enum ToolEventInfoType
{
#pragma warning disable CS1591
    [EnumMember(Value = "cursor-update")]
    CursorUpdate,
    [EnumMember(Value = "move")]
    Move,
    [EnumMember(Value = "reshape")]
    Reshape,
    [EnumMember(Value = "rotate")]
    Rotate,
    [EnumMember(Value = "scale")]
    Scale,
    [EnumMember(Value = "selection-change")]
    SelectionChange,
    [EnumMember(Value = "vertex-add")]
    VertexAdd,
    [EnumMember(Value = "vertex-remove")]
    VertexRemove
#pragma warning restore CS1591
}