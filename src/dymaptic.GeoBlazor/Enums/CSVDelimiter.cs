// Hand-maintained: ArcGIS 5.x declares CSVLayer.delimiter as the delimiter character itself, which is not a
// member name in any casing, so the characters live here as wire literals and a regeneration defers to this
// file.
// A delimiter outside the pinned set now reads as Comma, where the deleted converter threw
// NotSupportedException for it.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Possible Column Delimiters for CSVLayer
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<CSVDelimiter>))]
[CodeGenerationIgnore]
public enum CSVDelimiter
{
#pragma warning disable CS1591
    [EnumMember(Value = ",")]
    Comma,
    [EnumMember(Value = " ")]
    Space,
    [EnumMember(Value = ";")]
    Semicolon,
    [EnumMember(Value = "|")]
    Pipe,
    [EnumMember(Value = "\t")]
    TabDelimited
#pragma warning restore CS1591
}