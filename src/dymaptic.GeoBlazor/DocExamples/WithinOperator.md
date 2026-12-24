## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.WithinOperator#parameter:Execute.Outer#1 hash: dfc6e9bf30c6c483 -->

```csharp
// ArcGIS: withinOperator.execute(polygon1, polygon2). GeoBlazor: inject WithinOperator, then await Execute.
// True when the first geometry lies completely inside the second.
bool? isWithin = await WithinOperator.Execute(inner: polygon1, outer: polygon2);
```
