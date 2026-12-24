## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.BufferOperator#parameter:Execute.Options#1 hash: 9420c62a1138726c -->

```csharp
// ArcGIS: bufferOperator.execute(polyline, 1000). GeoBlazor: inject BufferOperator, then await Execute.
Polygon? buffer = await BufferOperator.Execute(polyline, distance: 1000, unit: Unit.Meters);
```
