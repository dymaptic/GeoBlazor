namespace dymaptic.GeoBlazor.Components.Renderers;

public partial class RasterShadedReliefRenderer : IImageryRenderer
{
    // ArcGIS lists this renderer in the ImageryLayer.renderer union, but the generated declaration did not name
    // IImageryRenderer, so ImageryRendererConverter had no target type and the renderer read back as null. The rule in
    // CustomGenerationRules.json (TypesWithCustomInterfaces) makes the generated declaration name it too; naming an
    // interface in both partial declarations is legal.

    /// <inheritdoc />
    public ImageryRendererType Type => ImageryRendererType.RasterShadedRelief;
}
