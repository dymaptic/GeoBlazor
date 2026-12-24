## Sketch edges in mesh symbol

<!-- key: dymaptic.GeoBlazor.Components.SketchEdges3D#class:SketchEdges3D#1 hash: 0482fcd02c6ea63d -->

```csharp
// GeoBlazor: SketchEdges3D is set on a symbol layer's Edges property.
// For a mesh, pass it to new FillSymbol3DLayer(edges: sketchEdges).
var sketchEdges = new SketchEdges3D(
    color: new MapColor(50, 50, 50, 0.5),
    size: new Dimension(1.5),
    extensionLength: 2
);
```
