namespace dymaptic.GeoBlazor.Components.Layers;

public partial class CSVLayer
{


    /// <inheritdoc />
    public override LayerType Type => LayerType.CSV;

    /// <inheritdoc />
    public string FeatureTableLayerType => Type.ToString();

}