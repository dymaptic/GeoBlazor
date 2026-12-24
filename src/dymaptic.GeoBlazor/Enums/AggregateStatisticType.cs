namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Defines the type of statistic used to aggregate data returned from <see cref="AggregateField.OnStatisticField" />
///     or <see cref="AggregateField.OnStatisticExpression" />.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<AggregateStatisticType>))]
public enum AggregateStatisticType
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "avg")]
    Avg,
    [EnumMember(Value = "count")]
    Count,
    [EnumMember(Value = "max")]
    Max,
    [EnumMember(Value = "min")]
    Min,
    [EnumMember(Value = "mode")]
    Mode,
    [EnumMember(Value = "sum")]
    Sum
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}