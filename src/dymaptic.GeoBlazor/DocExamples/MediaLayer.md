## Media layer source at runtime

<!-- key: dymaptic.GeoBlazor.Components.Layers.MediaLayer#property:Source#1 hash: 5e2e3adf4aebd220 -->

```csharp
// ArcGIS: layer.source = new ImageElement({ image, georeference }).
// GeoBlazor: Source takes the ImageElement (or a VideoElement, or a LocalMediaElementSource) directly.
await layer.SetSource(new ImageElement(
    image: new ImageElementImage(imageElementImageString:
        "https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/new-orleans/neworleans1891.png"),
    // An extent in Web Mercator: xmax, xmin, ymax, ymin.
    georeference: new ExtentAndRotationGeoreference(
        Extent: new Extent(-10006982.87, -10047456.28, 3514468.91, 3486722.27))));
```
