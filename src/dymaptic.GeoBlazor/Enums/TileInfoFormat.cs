namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Image format of the cached tiles.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<TileInfoFormat>))]
public enum TileInfoFormat
{
#pragma warning disable CS1591
    [EnumMember(Value = "png")]
    Png,
    [EnumMember(Value = "png-8")]
    Png8,
    [EnumMember(Value = "png-24")]
    Png24,
    [EnumMember(Value = "png-32")]
    Png32,
    [EnumMember(Value = "jpg")]
    Jpg,
    [EnumMember(Value = "dib")]
    Dib,
    [EnumMember(Value = "tiff")]
    Tiff,
    [EnumMember(Value = "emf")]
    Emf,
    [EnumMember(Value = "ps")]
    Ps,
    [EnumMember(Value = "pdf")]
    Pdf,
    [EnumMember(Value = "gif")]
    Gif,
    [EnumMember(Value = "svg")]
    Svg,
    [EnumMember(Value = "svgz")]
    Svgz,
    [EnumMember(Value = "mixed")]
    Mixed,
    [EnumMember(Value = "lerc")]
    Lerc,
    [EnumMember(Value = "lerc-2d")]
    Lerc2d,
    [EnumMember(Value = "pbf")]
    Pbf,
    [EnumMember(Value = "raw")]
    Raw,
    [EnumMember(Value = "indexed-vector")]
    IndexedVector
#pragma warning restore CS1591
}