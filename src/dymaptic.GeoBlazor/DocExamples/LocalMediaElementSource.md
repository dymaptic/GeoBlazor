## Add an image element to a media layer at runtime

<!-- key: dymaptic.GeoBlazor.Components.LocalMediaElementSource#property:Elements#1 hash: 02327585659a9eba -->

```csharp
// ArcGIS: layer.source.elements.add(imageElement). GeoBlazor awaits the same add on the
// local media element source the layer holds.
var imageElement = new ImageElement(
    image: "https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/neworleans1891.png",
    georeference: new ExtentAndRotationGeoreference(
        Extent: new Extent(
            xmax: -10006982.870152846,
            xmin: -10047456.27662979,
            ymax: 3514468.91365495,
            ymin: 3486722.2723874687,
            spatialReference: new SpatialReference(wkid: 102100))));

await mediaLayerSource.AddToElements(imageElement);
```

## Remove an image element from a media layer

<!-- key: dymaptic.GeoBlazor.Components.LocalMediaElementSource#property:Elements#2 hash: 162c67cedabf0996 -->

```csharp
// ArcGIS: layer.source.elements.remove(selectedImageElement).
await mediaLayerSource.RemoveFromElements(selectedImageElement);
```
