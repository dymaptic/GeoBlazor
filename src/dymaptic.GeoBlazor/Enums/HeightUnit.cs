// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS 5.x declares
// HeightModelInfo.heightUnit as an inline union rather than as a type named HeightUnit, so the
// exact wire literal is pinned on each member here and nowhere else. [CodeGenerationIgnore] is what
// keeps a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The unit of the vertical coordinate system.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-HeightModelInfo.html#heightUnit">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<HeightUnit>))]
[CodeGenerationIgnore]
public enum HeightUnit
{
#pragma warning disable CS1591
    [EnumMember(Value = "meters")]
    Meters,
    [EnumMember(Value = "feet")]
    Feet,
    [EnumMember(Value = "us-feet")]
    UsFeet,
    [EnumMember(Value = "clarke-feet")]
    ClarkeFeet,
    [EnumMember(Value = "clarke-yards")]
    ClarkeYards,
    [EnumMember(Value = "clarke-links")]
    ClarkeLinks,
    [EnumMember(Value = "sears-yards")]
    SearsYards,
    [EnumMember(Value = "sears-feet")]
    SearsFeet,
    [EnumMember(Value = "sears-chains")]
    SearsChains,
    [EnumMember(Value = "benoit-1895-b-chains")]
    Benoit1895BChains,
    [EnumMember(Value = "indian-yards")]
    IndianYards,
    [EnumMember(Value = "indian-1937-yards")]
    Indian1937Yards,
    [EnumMember(Value = "gold-coast-feet")]
    GoldCoastFeet,
    [EnumMember(Value = "sears-1922-truncated-chains")]
    Sears1922TruncatedChains,
    [EnumMember(Value = "50-kilometers")]
    FiftyKilometers,
    [EnumMember(Value = "150-kilometers")]
    OneHundredFiftyKilometers
#pragma warning restore CS1591
}