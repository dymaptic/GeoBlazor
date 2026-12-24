## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.BoundaryOperator#parameter:Execute.Geometry#1 hash: 66c53768042bf8fa -->

```csharp
// ArcGIS: boundaryOperator.execute(polygon). GeoBlazor: inject BoundaryOperator, then await Execute.
IGeometryWithoutMeshUnion? boundary = await BoundaryOperator.Execute(polygon);
```
