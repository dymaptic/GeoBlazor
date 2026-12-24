namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The base color scheme used by widgets and components
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ArcGISTheme>))]
public enum ArcGISTheme
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "light")]
    Light,
    [EnumMember(Value = "dark")]
    Dark
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}