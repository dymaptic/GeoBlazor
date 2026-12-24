namespace dymaptic.GeoBlazor.Components.Layers;

[Experimental("GeoBlazor_Untested", UrlFormat = "https://docs.geoblazor.com/pages/untested.html")]
public partial class CatalogFootprintLayer
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public string FeatureTableLayerType => Type.ToString();

    /// <inheritdoc />
    public override LayerType Type => LayerType.CatalogFootprint;
}