namespace dymaptic.GeoBlazor.Components.Layers;

public partial class ImageryTileLayer
{
    /// <inheritdoc />
    public override LayerType Type => LayerType.ImageryTile;


    /// <summary>
    ///     Retrieves the <see cref="RasterInfo"/> for the layer from the server.
    /// </summary>
    public async Task<RasterInfo?> GetServiceRasterInfo()
    {
        if (JsComponentReference is null) return null;
        return await JsComponentReference.InvokeAsync<RasterInfo>("getServiceRasterInfo");
    }

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {

            case DimensionalDefinition definition:
                if (!_multidimensionalDefinition.Contains(definition))
                {
                    _multidimensionalDefinition.Add(definition);
                    if (MapRendered)
                    {
                        await UpdateLayer();
                    }
                }

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }
    /// <inheritdoc />
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {

            case DimensionalDefinition definition:
                if (_multidimensionalDefinition.Remove(definition) && MapRendered)
                {
                    await UpdateLayer();
                }

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }


    private List<DimensionalDefinition> _multidimensionalDefinition = [];
}