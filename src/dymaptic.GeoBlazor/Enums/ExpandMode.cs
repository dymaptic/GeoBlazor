namespace dymaptic.GeoBlazor.Enums;

/// <summary>
/// The mode in which the Expand widget displays. These modes are listed below.
/// Possible Values:"auto"|"floating"|"drawer"
/// Default Value:"auto"
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ExpandMode>))]
public enum ExpandMode
{
#pragma warning disable CS1591
    [EnumMember(Value = "auto")]
    Auto,
    [EnumMember(Value = "floating")]
    Floating,
    [EnumMember(Value = "drawer")]
    Drawer
#pragma warning restore CS1591
}