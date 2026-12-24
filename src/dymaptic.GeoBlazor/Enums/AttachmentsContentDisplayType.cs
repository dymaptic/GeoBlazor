namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The type of content to display in the AttachmentsContent.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<AttachmentsContentDisplayType>))]
public enum AttachmentsContentDisplayType
{
#pragma warning disable CS1591
    [EnumMember(Value = "auto")]
    Auto,
    [EnumMember(Value = "preview")]
    Preview,
    [EnumMember(Value = "list")]
    List
#pragma warning restore CS1591
}