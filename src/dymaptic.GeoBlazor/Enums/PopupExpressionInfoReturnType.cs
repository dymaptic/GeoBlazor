namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Enumeration for PopupExpressionInfoReturnType
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PopupExpressionInfoReturnType>))]
public enum PopupExpressionInfoReturnType
{
#pragma warning disable CS1591
    [EnumMember(Value = "number")]
    Number,
    [EnumMember(Value = "string")]
    String
#pragma warning restore CS1591
}