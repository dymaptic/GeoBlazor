// Hand-maintained: ArcGIS 5.x declares an imagery layer's format as an inline union rather than as a type
// named ImageFormat, so the members and their wire literals live here and a regeneration defers to this
// file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.imageformat">GeoBlazor Docs</a>
///     The format of the data sent by the server.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ImageFormat>))]
[CodeGenerationIgnore]
public enum ImageFormat
{
#pragma warning disable CS1591
    [EnumMember(Value = "png")]
    Png,
    [EnumMember(Value = "png8")]
    Png8,
    [EnumMember(Value = "png24")]
    Png24,
    [EnumMember(Value = "png32")]
    Png32,
    [EnumMember(Value = "jpg")]
    Jpg,
    [EnumMember(Value = "bmp")]
    Bmp,
    [EnumMember(Value = "gif")]
    Gif,
    [EnumMember(Value = "jpgpng")]
    Jpgpng,
    [EnumMember(Value = "lerc")]
    Lerc,
    [EnumMember(Value = "tiff")]
    Tiff,
    [EnumMember(Value = "bip")]
    Bip,
    [EnumMember(Value = "bsq")]
    Bsq
#pragma warning restore CS1591
}