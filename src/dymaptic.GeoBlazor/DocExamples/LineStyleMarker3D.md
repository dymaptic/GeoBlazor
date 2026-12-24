## Line marker on a 3D line symbol

<!-- key: dymaptic.GeoBlazor.Components.LineStyleMarker3D#class:LineStyleMarker3D#1 hash: 3e8d5ba789df7923 -->

```csharp
// ArcGIS autocasts the marker inside the symbol layer; GeoBlazor nests the same pieces.
var symbol = new LineSymbol3D(
    symbolLayers:
    [
        new LineSymbol3DLayer(
            marker: new LineStyleMarker3D(
                style: LineMarkerStyle.X,
                color: new MapColor("blue"),
                placement: LineMarkerPlacement.Begin))
    ]);
```
