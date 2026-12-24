namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Possible types of joins for a <see cref="JoinTableDataSource"/>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<DynamicJoinType>))]
public enum DynamicJoinType
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "left-outer-join")]
    LeftOuterJoin,
    [EnumMember(Value = "left-inner-join")]
    LeftInnerJoin
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}