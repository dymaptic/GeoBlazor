// Hand-maintained: ArcGIS 5.x declares TimeInterval.unit as the TimeUnit union rather than as a type named
// TemporalTime, so the members and their wire literals live here and a regeneration defers to this
// file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.temporaltime">GeoBlazor Docs</a>
///     Temporal units. Used by TimeInterval on Feature Layers.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-TimeInterval.html">ArcGIS Maps SDK for JavaScript</a>
///     Used by Feature Layer.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<TemporalTime>))]
[CodeGenerationIgnore]
public enum TemporalTime
{
#pragma warning disable CS1591
    [EnumMember(Value = "milliseconds")]
    Milliseconds,
    [EnumMember(Value = "seconds")]
    Seconds,
    [EnumMember(Value = "minutes")]
    Minutes,
    [EnumMember(Value = "hours")]
    Hours,
    [EnumMember(Value = "days")]
    Days,
    [EnumMember(Value = "weeks")]
    Weeks,
    [EnumMember(Value = "months")]
    Months,
    [EnumMember(Value = "years")]
    Years,
    [EnumMember(Value = "decades")]
    Decades,
    [EnumMember(Value = "centuries")]
    Centuries
#pragma warning restore CS1591
}