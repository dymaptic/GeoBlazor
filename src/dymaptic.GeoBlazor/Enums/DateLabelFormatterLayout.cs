namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The layout of the date label formatter.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<DateLabelFormatterLayout>))]
public enum DateLabelFormatterLayout
{
#pragma warning disable CS1591
    [EnumMember(Value = "compact")]
    Compact,
    [EnumMember(Value = "wide")]
    Wide
#pragma warning restore CS1591
}