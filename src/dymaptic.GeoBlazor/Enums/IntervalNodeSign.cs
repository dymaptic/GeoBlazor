// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS 5.x declares
// IntervalNode.op as an inline union rather than as a type named IntervalNodeSign, so the exact
// wire literal is pinned on each member here and nowhere else. [CodeGenerationIgnore] is what keeps
// a regeneration off the file.
// A JSON null, or a sign outside the pinned set, now reads as Positive, where the deleted converter
// read NoSign for both.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Interval node sign.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-core-sql-WhereClause.html#IntervalNode">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<IntervalNodeSign>))]
[CodeGenerationIgnore]
public enum IntervalNodeSign
{
#pragma warning disable CS1591
    [EnumMember(Value = "+")]
    Positive,
    [EnumMember(Value = "-")]
    Negative,
    [EnumMember(Value = "")]
    NoSign
#pragma warning restore CS1591
}