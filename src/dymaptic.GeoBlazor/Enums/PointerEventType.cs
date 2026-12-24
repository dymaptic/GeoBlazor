namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Discriminates which pointer interaction raised a <see cref="PointerEvent" />.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PointerEventType>))]
[CodeGenerationIgnore]
public enum PointerEventType
{
#pragma warning disable CS1591
    [EnumMember(Value = "pointer-down")]
    PointerDown,
    [EnumMember(Value = "pointer-up")]
    PointerUp,
    [EnumMember(Value = "pointer-enter")]
    PointerEnter,
    [EnumMember(Value = "pointer-leave")]
    PointerLeave,
    [EnumMember(Value = "pointer-move")]
    PointerMove
#pragma warning restore CS1591
}