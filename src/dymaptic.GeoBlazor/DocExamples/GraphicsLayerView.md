## Query the graphics in a graphics layer view

<!-- key: dymaptic.GeoBlazor.Components.GraphicsLayerView#method:QueryGraphics#1 hash: 39a3aa29e03f9a0b -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <GraphicsLayer OnLayerViewCreate="OnLayerViewCreate">
            <Graphic>
                <Point Longitude="-118.805" Latitude="34.027" />
                <SimpleMarkerSymbol Color="@(new MapColor(0, 122, 194))" />
            </Graphic>
        </GraphicsLayer>
    </Map>
</MapView>

@code {
    private Graphic[]? _graphics;

    private async Task OnLayerViewCreate(LayerViewCreateEvent createEvent)
    {
        if (createEvent.LayerView is not GraphicsLayerView layerView)
        {
            return;
        }

        // ArcGIS waits for layerView.updating to be false before querying; GeoBlazor awaits
        // the query, which resolves once the layer view has settled.
        _graphics = await layerView.QueryGraphics();
    }
}
```
