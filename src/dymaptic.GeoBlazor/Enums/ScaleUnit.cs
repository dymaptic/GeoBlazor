namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Possible unit values for the <see cref="ScaleBarWidget" />
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ScaleUnit>))]
public enum ScaleUnit
{
#pragma warning disable CS1591
    [Obsolete("Use Imperial Instead")]
    [EnumMember(Value = "non-metric")]
    NonMetric,
    [EnumMember(Value = "metric")]
    Metric,
    [EnumMember(Value = "dual")]
    Dual,
    [EnumMember(Value = "imperial")]
    Imperial
#pragma warning restore CS1591
}