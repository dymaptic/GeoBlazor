## Integrated mesh from a scene service

<!-- key: dymaptic.GeoBlazor.Components.Layers.IntegratedMeshLayer#class:IntegratedMeshLayer#1 hash: c33698d90f9e840f -->

```razor
<SceneView Zoom="1" Latitude="50.11" Longitude="8.68">
    <Map>
        @* An integrated mesh draws in a 3D scene view; the URL points at the mesh layer in the scene service. *@
        <IntegratedMeshLayer Url="https://tiles.arcgis.com/tiles/u0sSNqDXr7puKJrF/arcgis/rest/services/Frankfurt2017_v17/SceneServer/layers/0" />
    </Map>
</SceneView>
```

## Replace part of the mesh

<!-- key: dymaptic.GeoBlazor.Components.Layers.IntegratedMeshLayer#property:Modifications#1 hash: f1a381ddf193c531 -->

```csharp
// A simple polygon over the part of the mesh to replace. The geometry must be in the layer's
// spatial reference; Web Mercator to WGS84 is reprojected for you.
var polygon = new Polygon(
[
    [
        new MapPoint(8.670, 50.100),
        new MapPoint(8.690, 50.100),
        new MapPoint(8.690, 50.120),
        new MapPoint(8.670, 50.120),
        new MapPoint(8.670, 50.100)
    ]
]);

// ArcGIS wraps the list in a SceneModifications object and sets type: "replace" on each
// SceneModification. GeoBlazor puts the list straight on the layer, and SceneModification exposes
// only Geometry, so the replace is what every entry means.
await layer.SetModifications([new SceneModification { Geometry = polygon }]);
```
