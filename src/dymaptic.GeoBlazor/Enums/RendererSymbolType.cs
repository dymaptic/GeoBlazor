// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS 5.x declares the
// smart-mapping renderer symbolType values as an inline union rather than as a type named
// RendererSymbolType, so the exact wire literal is pinned on each member here and nowhere else.
// [CodeGenerationIgnore] is what keeps a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The type of symbol to generate. Default 2d.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-smartMapping-renderers-color.html#createAgeRenderer">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<RendererSymbolType>))]
[CodeGenerationIgnore]
public enum RendererSymbolType
{
    /// <summary>
    ///     2d
    /// </summary>
    [EnumMember(Value = "2d")]
    TwoDimensional,
    /// <summary>
    ///     3d-flat
    /// </summary>
    [EnumMember(Value = "3d-flat")]
    ThreeDimensionalFlat,
    /// <summary>
    ///     3d-volumetric
    /// </summary>
    [EnumMember(Value = "3d-volumetric")]
    ThreeDimensionalVolumetric,
    /// <summary>
    ///     3d-volumetric-uniform
    /// </summary>
    [EnumMember(Value = "3d-volumetric-uniform")]
    ThreeDimensionalVolumetricUniform
}