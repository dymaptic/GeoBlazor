## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.CutOperator#parameter:Execute.Polyline#1 hash: 14a1bb0eee9090d8 -->

```csharp
// ArcGIS: cutOperator.execute(polygon, polyline). GeoBlazor: inject CutOperator, then await Execute.
IGeometryWithoutMeshUnion[]? cutGeometries = await CutOperator.Execute(polygon, polyline);
```
