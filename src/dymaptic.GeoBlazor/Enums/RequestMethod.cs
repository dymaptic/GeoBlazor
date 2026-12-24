namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Request methods for the <see cref="RequestOptions" /> class.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<RequestMethod>))]
public enum RequestMethod
{
#pragma warning disable CS1591
    [EnumMember(Value = "auto")]
    Auto,
    [EnumMember(Value = "delete")]
    Delete,
    [EnumMember(Value = "head")]
    Head,
    [EnumMember(Value = "post")]
    Post,
    [EnumMember(Value = "put")]
    Put
#pragma warning restore CS1591
}