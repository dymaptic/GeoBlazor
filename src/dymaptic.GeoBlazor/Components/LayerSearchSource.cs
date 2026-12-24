namespace dymaptic.GeoBlazor.Components;

public partial class LayerSearchSource
{
    /// <inheritdoc/>
    public override SearchSourceType Type => SearchSourceType.Layer;


    /// <inheritdoc/>
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Layer layer:
                if (!layer.Equals(Layer))
                {
                    Layer = layer;
                    LayerId = layer.Id;
                }

                break;
            default:
                await base.RegisterChildComponent(child);
                break;
        }
    }

    /// <inheritdoc/>
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Layer _:
                Layer = null;
                LayerId = null;
                break;
            default:
                await base.UnregisterChildComponent(child);
                break;
        }
    }

    /// <inheritdoc />
    public override void ValidateRequiredChildren()
    {
        Layer?.ValidateRequiredChildren();
        base.ValidateRequiredChildren();
    }
}