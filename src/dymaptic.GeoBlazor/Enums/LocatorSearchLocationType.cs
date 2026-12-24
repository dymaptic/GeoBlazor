namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Defines the type of location, either street or rooftop, of the point returned from the World Geocoding Service.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<LocatorSearchLocationType>))]
public enum LocatorSearchLocationType
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "rooftop")]
    Rooftop,
    [EnumMember(Value = "street")]
    Street
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}