## Tile layer from a cached map service

<!-- key: dymaptic.GeoBlazor.Components.Layers.TileLayer#class:TileLayer#1 hash: efc14abef795e1fa -->

```razor
@* ArcGIS loads the class with $arcgis.import(); GeoBlazor's component is already there. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <TileLayer Url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer" />
    </Map>
</MapView>
```

## Cached tile service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.TileLayer#property:Url#1 hash: 9a696626fba71347 -->

```razor
@* The URL points at a cached tiled map service, not a dynamic one. *@
<TileLayer Url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer" />
```

## Find a sublayer in the flat sublayer list

<!-- key: dymaptic.GeoBlazor.Components.Layers.TileLayer#property:AllSublayers#1 hash: e980daf0c2c4a26a -->

```csharp
// allSublayers is one flat list of every sublayer, the sublayers of sublayers included.
Sublayer? tractSublayer = tileLayer.AllSublayers?.FirstOrDefault(sublayer => sublayer.SublayerId == 5);
```
