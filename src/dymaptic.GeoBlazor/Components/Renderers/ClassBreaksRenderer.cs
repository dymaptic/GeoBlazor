namespace dymaptic.GeoBlazor.Components.Renderers;

public partial class ClassBreaksRenderer : IImageryRenderer
{
    // ArcGIS lists this renderer in the ImageryLayer.renderer union, but the generated declaration did not name
    // IImageryRenderer, so ImageryRendererConverter had no target type and the renderer read back as null. The rule in
    // CustomGenerationRules.json (TypesWithCustomInterfaces) makes the generated declaration name it too; naming an
    // interface in both partial declarations is legal.

    /// <inheritdoc />
    [JsonIgnore] // ignore bc we have two "Type" properties that will serialize to the same value
    ImageryRendererType IImageryRenderer.Type => ImageryRendererType.ClassBreaks;
}
