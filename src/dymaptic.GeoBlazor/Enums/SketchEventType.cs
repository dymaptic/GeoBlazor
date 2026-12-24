namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The possible types of the <see cref="SketchEvent"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SketchEventType>))]
public enum SketchEventType
{
#pragma warning disable CS1591
    [EnumMember(Value = "create")]
    Create,
    [EnumMember(Value = "update")]
    Update,
    [EnumMember(Value = "undo")]
    Undo,
    [EnumMember(Value = "redo")]
    Redo,
    [EnumMember(Value = "delete")]
    Delete
#pragma warning restore CS1591
}