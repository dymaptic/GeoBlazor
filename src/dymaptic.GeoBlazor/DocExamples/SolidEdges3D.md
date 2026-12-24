## Solid edges on a 3D symbol layer

<!-- key: dymaptic.GeoBlazor.Components.SolidEdges3D#class:SolidEdges3D#1 hash: 1118d20545995aae -->

```csharp
// ArcGIS autocasts edges: { type: "solid" } into a SolidEdges3D on a fill symbol layer.
// GeoBlazor has the same object, assigned to the symbol layer's Edges property.
var edges = new SolidEdges3D(
    size: 1,
    color: new MapColor(50, 50, 50, 0.5));
```
