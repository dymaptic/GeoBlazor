## Constrain the view to Lower Manhattan

<!-- key: dymaptic.GeoBlazor.Components.MapViewConstraints#class:MapViewConstraints#1 hash: 9bb851fd62a21927 -->

```csharp
// ArcGIS assigns the record to view.constraints; GeoBlazor has an awaited setter for it.
await _view.SetConstraints(new MapViewConstraints(
    geometry: new Extent(xmin: -74.020, ymin: 40.700, xmax: -73.971, ymax: 40.73),
    minScale: 500000,
    maxScale: 0,
    rotationEnabled: false));
```

## Constrain the view with explicit LODs

<!-- key: dymaptic.GeoBlazor.Components.MapViewConstraints#class:MapViewConstraints#2 hash: 31583a4dc6735629 -->

```csharp
// ArcGIS builds the LODs with TileInfo.create({ spatialReference, numLODs: 32 }). GeoBlazor
// has no such factory, so take the LODs from tile info you already have.
var spatialReference = new SpatialReference(wkid: 2154);
IReadOnlyList<LOD>? lods = tileInfo.Lods;

var constraints = new MapViewConstraints(lods: lods, snapToZoom: false);

await _view.SetSpatialReference(spatialReference);
await _view.SetCenter(new Point(x: 0, y: 0, spatialReference: spatialReference));
await _view.SetConstraints(constraints);
```
