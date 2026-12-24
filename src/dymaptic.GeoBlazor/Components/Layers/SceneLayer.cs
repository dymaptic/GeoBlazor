namespace dymaptic.GeoBlazor.Components.Layers;

public partial class SceneLayer
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public string FeatureTableLayerType => Type.ToString();

    /// <inheritdoc />
    public override LayerType Type => LayerType.Scene;
}