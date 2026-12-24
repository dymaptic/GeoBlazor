namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.imageareaparameterslinearunit">GeoBlazor Docs</a>
///     Linear unit used for a perimeter calculation.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-ImageAreaParameters.html#linearUnit">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ImageAreaParametersLinearUnit>))]
[CodeGenerationIgnore]
public enum ImageAreaParametersLinearUnit
{
#pragma warning disable CS1591
    [EnumMember(Value = "millimeters")]
    Millimeters,
    [EnumMember(Value = "centimeters")]
    Centimeters,
    [EnumMember(Value = "decimeters")]
    Decimeters,
    [EnumMember(Value = "meters")]
    Meters,
    [EnumMember(Value = "kilometers")]
    Kilometers,
    [EnumMember(Value = "inches")]
    Inches,
    [EnumMember(Value = "feet")]
    Feet,
    [EnumMember(Value = "yards")]
    Yards,
    [EnumMember(Value = "miles")]
    Miles,
    [EnumMember(Value = "nautical-miles")]
    NauticalMiles,
    [EnumMember(Value = "us-feet")]
    UsFeet,
    [EnumMember(Value = "decimal-degrees")]
    DecimalDegrees,
    [EnumMember(Value = "points")]
    Points,
    [EnumMember(Value = "unknown")]
    Unknown
#pragma warning restore CS1591
}