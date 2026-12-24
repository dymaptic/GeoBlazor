namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The active menu of the search widget.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SearchMenu>))]
public enum SearchMenu
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "none")]
    None,
    [EnumMember(Value = "suggestion")]
    Suggestion,
    [EnumMember(Value = "source")]
    Source,
    [EnumMember(Value = "warning")]
    Warning
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}