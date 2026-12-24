namespace dymaptic.GeoBlazor.Components.Layers;

public partial class TileLayer
{
    /// <inheritdoc />
    public override LayerType Type => LayerType.Tile;


    /// <summary>  
    ///     Asynchronously retrieve the current value of the Subtables property.  
    /// </summary>  
    public Task<IReadOnlyList<Sublayer>?> GetSubtables()
    {
        throw new NotImplementedException();
    }


    /// <inheritdoc />
    internal override async Task UpdateFromJavaScript(Layer renderedLayer)
    {
        await base.UpdateFromJavaScript(renderedLayer);
        TileLayer renderedTileLayer = (TileLayer)renderedLayer;

        Sublayers ??= [];

        if (renderedTileLayer.Sublayers is not null)
        {
            // create or update each sublayer individually
            foreach (Sublayer renderedSubLayer in renderedTileLayer.Sublayers!)
            {
                Sublayer? matchingLayer = Sublayers.FirstOrDefault(l => l.Id == renderedSubLayer.Id);

                if (matchingLayer is not null)
                {
                    matchingLayer.Parent = this;
                    matchingLayer.View = View;
                    matchingLayer.Layer = this;
                    await matchingLayer.UpdateFromJavaScript(renderedSubLayer);
                }
                else
                {
                    await RegisterNewSublayer(renderedSubLayer);
                }
            }
        }

        AllSublayers = Sublayers.Concat(Sublayers.SelectMany(s => s.GetAllSublayers() ?? [])).ToList();
    }

    private async Task RegisterNewSublayer(Sublayer sublayer)
    {
        sublayer.Parent = this;
        sublayer.View = View;
        sublayer.Layer = this;
        Sublayers ??= [];
        Sublayers = [.. Sublayers, sublayer];

        if (sublayer.Sublayers is null)
        {
            return;
        }

        foreach (Sublayer subsub in sublayer.Sublayers)
        {
            await RegisterNewSublayer(subsub);
        }
    }
}