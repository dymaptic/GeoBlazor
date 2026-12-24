namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Return types for the <see cref="SupportExpressionInfo"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SupportExpressionInfoReturnType>))]
public enum SupportExpressionInfoReturnType
{
#pragma warning disable CS1591
    [EnumMember(Value = "string")]
    String,
    [EnumMember(Value = "number")]
    Number
#pragma warning restore CS1591
}