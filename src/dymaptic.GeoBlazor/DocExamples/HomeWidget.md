## Go event

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HomeWidget#event:Go#1 hash: 2551c264216cf63e -->

```razor
@* ArcGIS listens for arcgisGo on the element; GeoBlazor raises OnGo. *@
<HomeWidget OnGo="OnGo" />

@code {
    private void OnGo()
    {
        Console.WriteLine("updating viewpoint");
    }
}
```

## Viewpoint centered on a polygon

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HomeWidget#property:Viewpoint#1 hash: 349f993215fbe7fe -->

```csharp
// ArcGIS: new Viewpoint({ targetGeometry: geom.extent }). The same construction works in GeoBlazor.
home.Viewpoint = new Viewpoint { TargetGeometry = polygon.Extent };
```
