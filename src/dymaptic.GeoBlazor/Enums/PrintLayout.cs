// Hand-maintained: ArcGIS 5.x types PrintTemplate.layout as a free-form layout name, so the standard
// service layouts the enum names, and their wire literals, live here and a regeneration defers to this
// file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.printlayout">GeoBlazor Docs</a>
///     Enumeration for PrintLayout
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PrintLayout>))]
[CodeGenerationIgnore]
public enum PrintLayout
{
#pragma warning disable CS1591
    [EnumMember(Value = "map-only")]
    MapOnly,
    [EnumMember(Value = "a3-landscape")]
    A3Landscape,
    [EnumMember(Value = "a3-portrait")]
    A3Portrait,
    [EnumMember(Value = "a4-landscape")]
    A4Landscape,
    [EnumMember(Value = "a4-portrait")]
    A4Portrait,
    [EnumMember(Value = "letter-ansi-a-landscape")]
    LetterAnsiALandscape,
    [EnumMember(Value = "letter-ansi-a-portrait")]
    LetterAnsiAPortrait,
    [EnumMember(Value = "tabloid-ansi-b-landscape")]
    TabloidAnsiBLandscape,
    [EnumMember(Value = "tabloid-ansi-b-portrait")]
    TabloidAnsiBPortrait,
    [EnumMember(Value = "all")]
    All
#pragma warning restore CS1591
}