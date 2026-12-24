namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The output image type of the MapImageLayer.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<MapImageFormat>))]
public enum MapImageFormat
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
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
    [EnumMember(Value = "pdf")]
    Pdf,
    [EnumMember(Value = "bmp")]
    Bmp,
    [EnumMember(Value = "gif")]
    Gif,
    [EnumMember(Value = "svg")]
    Svg,
    [EnumMember(Value = "pngjpg")]
    Pngjpg
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}