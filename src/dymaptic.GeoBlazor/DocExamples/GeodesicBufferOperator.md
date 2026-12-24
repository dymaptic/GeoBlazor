## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodesicBufferOperator#parameter:Execute.Options#1 hash: 6658e64b289fa4d3 -->

```csharp
// ArcGIS checks isLoaded() and calls load() before executing. GeoBlazor's Execute initializes the operator itself.
Polygon? buffer = await GeodesicBufferOperator.Execute(polyline, distance: 100);
```
