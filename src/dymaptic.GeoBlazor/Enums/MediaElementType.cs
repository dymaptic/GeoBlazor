namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The type of media element returned in the MediaHit results of the hitTest() method.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<MediaElementType>))]
public enum MediaElementType
{
    /// <summary>
    ///     The media element is an image.
    /// </summary>
    [EnumMember(Value = "image")]
    Image,

    /// <summary>
    ///     The media element is a video.
    /// </summary>
    [EnumMember(Value = "video")]
    Video
}