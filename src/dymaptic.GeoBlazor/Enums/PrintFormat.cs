// Hand-maintained: ArcGIS 5.x declares the print service's file formats as the PrintFileFormat union rather
// than as a type named PrintFormat, so the members and their wire literals live here and a regeneration
// defers to this file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The output format for a printed map.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PrintFormat>))]
[CodeGenerationIgnore]
public enum PrintFormat
{
#pragma warning disable CS1591
    [EnumMember(Value = "jpg")]
    Jpg,
    [EnumMember(Value = "png8")]
    Png8,
    [EnumMember(Value = "png32")]
    Png32,
    [EnumMember(Value = "pdf")]
    Pdf,
    [EnumMember(Value = "gif")]
    Gif,
    [EnumMember(Value = "tiff")]
    Tiff,
    [EnumMember(Value = "aix")]
    Aix,
    [EnumMember(Value = "eps")]
    Eps,
    [EnumMember(Value = "svg")]
    Svg,
    [EnumMember(Value = "svgz")]
    Svgz,
    [EnumMember(Value = "all")]
    All
#pragma warning restore CS1591
}