namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.model.separablewrapmodes">GeoBlazor Docs</a>
///     A separable wrap configuration for horizontal and vertical wrapping modes.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-support-MeshTexture.html#SeparableWrapModes">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="Horizontal">
///     Horizontal wrapping mode.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-support-MeshTexture.html#SeparableWrapModes">ArcGIS Maps SDK for JavaScript</a>
/// </param>
/// <param name="Vertical">
///     Vertical wrapping mode.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-support-MeshTexture.html#SeparableWrapModes">ArcGIS Maps SDK for JavaScript</a>
/// </param>
[CodeGenerationIgnore]
// the single-mode convenience constructor below makes constructor selection ambiguous for System.Text.Json
[method: JsonConstructor]
public record SeparableWrapModes(
    [property: JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    WrapMode? Horizontal = null,
    [property: JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    WrapMode? Vertical = null)
{
    /// <summary>
    ///     A separable wrap configuration for horizontal and vertical wrapping modes.
    /// </summary>
    /// <param name="mode">
    ///     A wrapping mode to be used for both horizontal and vertical directions.
    /// </param>
    public SeparableWrapModes(WrapMode? mode) : this(mode, mode)
    {
    }
}