## Map notes from a web map

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapNotesLayer#class:MapNotesLayer#1 hash: 58f18d055076a37d -->

```razor
@* A web map that already holds a map notes layer; the layer arrives with the web map. *@
<MapView Longitude="-122.3321" Latitude="47.6062" Zoom="9">
    <WebMap @ref="_map">
        <PortalItem PortalItemId="6b3bfc4900214761a709b5d5a6a3d92b" />
    </WebMap>
</MapView>

@code {
    private WebMap? _map;

    protected override Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || _map?.Layers is null)
        {
            return Task.CompletedTask;
        }

        // The layer type is map-notes, and its title comes from the web map.
        MapNotesLayer? notes = _map.Layers.OfType<MapNotesLayer>().FirstOrDefault();
        Console.WriteLine(notes?.Title);

        return Task.CompletedTask;
    }
}
```

## Map notes from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapNotesLayer#class:MapNotesLayer#2 hash: 48ce9c7c51059278 -->

```csharp
// ArcGIS: Layer.fromPortalItem({ portalItem: { id: … } }).then(layer => map.add(layer)).
// GeoBlazor creates the typed layer; rendering it inside Map adds it.
var layer = new MapNotesLayer
{
    PortalItem = new PortalItem { PortalItemId = "2e2f6840647d4cb9a384532652e5100f" }
};

await layer.Load();

// Zooming to the layer's extent works from the view: await view.GoTo(layer.FullExtent).
Console.WriteLine(layer.FullExtent);
```
