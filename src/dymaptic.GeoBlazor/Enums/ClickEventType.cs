namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Discriminates which click or hold interaction raised a <see cref="ClickEvent" />.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ClickEventType>))]
[CodeGenerationIgnore]
public enum ClickEventType
{
#pragma warning disable CS1591
    [EnumMember(Value = "click")]
    Click,
    [EnumMember(Value = "double-click")]
    DoubleClick,
    [EnumMember(Value = "immediate-click")]
    ImmediateClick,
    [EnumMember(Value = "immediate-double-click")]
    ImmediateDoubleClick,
    [EnumMember(Value = "hold")]
    Hold
#pragma warning restore CS1591
}