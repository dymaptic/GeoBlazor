// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS 5.x declares
// BinaryNode.operator as the SQL operator token itself rather than as a type named
// BinaryNodeOperator, so the exact wire literal is pinned on each member here and nowhere else.
// [CodeGenerationIgnore] is what keeps a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;
/// <summary>
///     Defines the way two expressions are combined to yield a single result.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-core-sql-WhereClause.html#BinaryNode">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<BinaryNodeOperator>))]
[CodeGenerationIgnore]
public enum BinaryNodeOperator
{
#pragma warning disable CS1591
    [EnumMember(Value = "AND")]
    And,
    [EnumMember(Value = "OR")]
    Or,
    [EnumMember(Value = "IS")]
    Is,
    [EnumMember(Value = "ISNOT")]
    IsNot,
    [EnumMember(Value = "IN")]
    In,
    [EnumMember(Value = "NOT IN")]
    NotIn,
    [EnumMember(Value = "BETWEEN")]
    Between,
    [EnumMember(Value = "NOTBETWEEN")]
    NotBetween,
    [EnumMember(Value = "LIKE")]
    Like,
    [EnumMember(Value = "NOT LIKE")]
    NotLike,
    [EnumMember(Value = "<>")]
    NotEqualTo,
    [EnumMember(Value = "<")]
    LessThan,
    [EnumMember(Value = ">")]
    GreaterThan,
    [EnumMember(Value = ">=")]
    GreaterThanOrEqualTo,
    [EnumMember(Value = "<=")]
    LessThanOrEqualTo,
    [EnumMember(Value = "=")]
    EqualTo,
    [EnumMember(Value = "*")]
    Times,
    [EnumMember(Value = "-")]
    Minus,
    [EnumMember(Value = "+")]
    Plus,
    [EnumMember(Value = "/")]
    DividedBy
#pragma warning restore CS1591
}