## Tile size

<!-- key: dymaptic.GeoBlazor.Model.TileInfo#property:Size#1 hash: d504828e26065d63 -->

```csharp
// ArcGIS: tileInfo.size = 256 sets both dimensions. GeoBlazor: Size is a [width, height] list.
var tileInfo = new TileInfo
{
    Size = [256, 256]
};
```

## LODs for a custom spatial reference

<!-- key: dymaptic.GeoBlazor.Model.TileInfo#parameter:Create.Options#2 hash: 1638138d32eb8aac -->

```csharp
// ArcGIS: TileInfo.create({ spatialReference, numLODs: 32 }).lods. GeoBlazor has no TileInfo.Create
// and no LOD generator, so name the LODs the view should snap to.
var constraints = new MapViewConstraints(snapToZoom: false,
    lods:
    [
        new LOD(level: 0, scale: 295829355.455),
        new LOD(level: 1, scale: 147914677.727),
        new LOD(level: 2, scale: 73957338.864)
    ]);

await mapView.SetConstraints(constraints);
```

## LODs from a cached service

<!-- key: dymaptic.GeoBlazor.Model.TileInfo#parameter:Create.Options#1 hash: 36a6eaf3ae9feb0c -->

```csharp
// ArcGIS: TileInfo.create().lods. GeoBlazor has no TileInfo.Create, but a cached tile service already
// publishes the same LODs on its own TileInfo.
var tileLayer = new TileLayer(url: "https://services.arcgisonline.com/arcgis/rest/services/World_Topo_Map/MapServer");
TileInfo? tileInfo = await tileLayer.GetTileInfo();

var constraints = new MapViewConstraints(lods: tileInfo?.Lods?.ToList());
```

## Scale to zoom

<!-- key: dymaptic.GeoBlazor.Model.TileInfo#parameter:ScaleToZoom.Scale#1 hash: 4c65b7dcb0d37257 -->

```csharp
// ArcGIS: layer.tileInfo.scaleToZoom(scale). GeoBlazor awaits the same call.
TileInfo tileInfo = (await vectorTileLayer.GetTileInfo())!;
double? zoom = await tileInfo.ScaleToZoom(9027);
```

## Zoom to scale

<!-- key: dymaptic.GeoBlazor.Model.TileInfo#parameter:ZoomToScale.Zoom#1 hash: 8e927c99eea7fe6a -->

```csharp
// ArcGIS: vectorLayer.tileInfo.zoomToScale(view.zoom). GeoBlazor awaits the same call.
TileInfo tileInfo = (await vectorTileLayer.GetTileInfo())!;
double? scale = await tileInfo.ZoomToScale(12);
```
