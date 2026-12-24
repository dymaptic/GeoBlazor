namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Defines how to interpolate pixel values.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PixelInterpolation>))]
public enum PixelInterpolation
{
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    [EnumMember(Value = "nearest")]
    Nearest,
    [EnumMember(Value = "bilinear")]
    Bilinear,
    [EnumMember(Value = "cubic")]
    Cubic,
    [EnumMember(Value = "majority")]
    Majority
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member
}