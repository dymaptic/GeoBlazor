## Dash pattern on a 3D line symbol

<!-- key: dymaptic.GeoBlazor.Components.LineStylePattern3D#class:LineStylePattern3D#1 hash: 2a4c29f828a11a7d -->

```csharp
// ArcGIS autocasts the pattern inside the symbol layer; GeoBlazor nests the same pieces.
var symbol = new LineSymbol3D(
    symbolLayers:
    [
        new LineSymbol3DLayer(
            material: new Symbol3DMaterial(color: new MapColor("red")),
            pattern: new LineStylePattern3D(style: LineStyle.Dash))
    ]);
```
