## Zoom the view to the layer's full extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.OpenStreetMapLayer#property:FullExtent#1 hash: 35271ec82334e424 -->

```razor
<MapView @ref="view" Longitude="0" Latitude="0" Zoom="2">
    <Map>
        <OpenStreetMapLayer @ref="layer" />
    </Map>
</MapView>

@code {
    private MapView? view;
    private OpenStreetMapLayer? layer;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || view is null || layer is null)
        {
            return;
        }

        // ArcGIS waits for layer.when() before copying layer.fullExtent to view.extent.
        Extent? fullExtent = await layer.GetFullExtent();
        await view.SetExtent(fullExtent);
    }
}
```

## Tile URL template and subdomains

<!-- key: dymaptic.GeoBlazor.Components.Layers.OpenStreetMapLayer#property:SubDomains#1 hash: 375d78ae96d265ec -->

```razor
@* ArcGIS: new WebTileLayer({ urlTemplate, subDomains }). OpenStreetMapLayer inherits both properties. *@
<WebTileLayer UrlTemplate="https://{subDomain}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              SubDomains="@_subDomains" />

@code {
    private readonly string[] _subDomains = ["a", "b", "c"];
}
```
