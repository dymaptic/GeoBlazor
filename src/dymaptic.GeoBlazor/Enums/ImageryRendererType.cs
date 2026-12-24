namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     An enum of all the possible IImageryRenderer types.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ImageryRendererType>))]
public enum ImageryRendererType
{
#pragma warning disable CS1591
    [EnumMember(Value = "class-breaks")]
    ClassBreaks,
    [EnumMember(Value = "flow")]
    Flow,
    [EnumMember(Value = "raster-colormap")]
    RasterColormap,
    [EnumMember(Value = "raster-shaded-relief")]
    RasterShadedRelief,
    [EnumMember(Value = "raster-stretch")]
    RasterStretch,
    [EnumMember(Value = "unique-value")]
    UniqueValue,
    [EnumMember(Value = "vector-field")]
    VectorField
#pragma warning restore CS1591
}