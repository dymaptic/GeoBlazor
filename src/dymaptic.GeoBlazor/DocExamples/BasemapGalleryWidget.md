## Local list of basemaps

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapGalleryWidget#property:Source#1 hash: 1154fa3dca07942e -->

```razor
@* ArcGIS: source = new LocalBasemapsSource({ basemaps }). GeoBlazor nests the source under the gallery. *@
<MapView Longitude="-118" Latitude="34" Zoom="5">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisLightGray" />
        </Basemap>
    </Map>
    <BasemapGalleryWidget Position="OverlayPosition.TopRight">
        <LocalBasemapsSource Basemaps="@_basemaps" />
    </BasemapGalleryWidget>
</MapView>

@code {
    private readonly List<Basemap> _basemaps =
    [
        new Basemap(basemapId: "topo-vector"),
        new Basemap(basemapId: "hybrid")
    ];
}
```

## Basemaps from a portal group

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapGalleryWidget#property:Source#2 hash: 79ccccfccbe1833c -->

```csharp
// ArcGIS passes a query object. GeoBlazor's query record carries the same keys and values.
gallery.Source = new PortalBasemapsSource(
    query: new PortalBasemapsSourceQuery(
        new Dictionary<string, string> { ["id"] = "bdb9d65e0b5c480c8dcc6916e7f4e099" }));
```
