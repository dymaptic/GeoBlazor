## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.OffsetOperator#parameter:Execute.Options#1 hash: 22d49b959b82fee7 -->

```csharp
// ArcGIS: offsetOperator.execute(polygon, 100). GeoBlazor: inject OffsetOperator, then await Execute.
IGeometryWithoutMeshUnion? offsetPolygon = await OffsetOperator.Execute(polygon, distance: 100);
```
