## Integrated mesh from a 3D tiles tileset

<!-- key: dymaptic.GeoBlazor.Components.Layers.IntegratedMesh3DTilesLayer#class:IntegratedMesh3DTilesLayer#1 hash: 753e055bcafec7e3 -->

```razor
<SceneView Zoom="1" Latitude="48.78" Longitude="9.18">
    <Map>
        @* A 3D tiles layer reads a tileset.json, not a scene service. *@
        <IntegratedMesh3DTilesLayer Url="https://tiles.arcgis.com/tiles/0z60TleH1Y2qkUzY/arcgis/rest/services/Stuttgart_WGS84/3DTilesServer/tileset.json" />
    </Map>
</SceneView>
```

## Replace part of the tileset

<!-- key: dymaptic.GeoBlazor.Components.Layers.IntegratedMesh3DTilesLayer#property:Modifications#1 hash: 2021076ba5d0da09 -->

```csharp
// A simple polygon over the part of the mesh to replace. The geometry must be in the layer's
// spatial reference; Web Mercator to WGS84 is reprojected for you.
var polygon = new Polygon(
[
    [
        new MapPoint(9.170, 48.770),
        new MapPoint(9.190, 48.770),
        new MapPoint(9.190, 48.790),
        new MapPoint(9.170, 48.790),
        new MapPoint(9.170, 48.770)
    ]
]);

// ArcGIS wraps the list in a SceneModifications object and sets type: "replace" on each
// SceneModification. GeoBlazor puts the list straight on the layer, and SceneModification exposes
// only Geometry, so the replace is what every entry means.
await layer.SetModifications([new SceneModification { Geometry = polygon }]);
```
