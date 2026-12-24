## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.OverlapsOperator#parameter:Execute.Geometry2#1 hash: 29e2f498e7b8977a -->

```csharp
// ArcGIS: overlapsOperator.execute(polygon1, polygon2). GeoBlazor: inject OverlapsOperator, then await Execute.
// True when the geometries overlap without one containing the other.
bool? overlaps = await OverlapsOperator.Execute(polygon1, polygon2);
```
