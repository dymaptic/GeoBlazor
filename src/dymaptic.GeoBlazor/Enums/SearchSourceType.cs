namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The type of search source.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SearchSourceType>))]
public enum SearchSourceType
{
#pragma warning disable CS1591
    [EnumMember(Value = "locator")]
    Locator,
    [EnumMember(Value = "layer")]
    Layer
#pragma warning restore CS1591
}