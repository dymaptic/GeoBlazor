## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.DifferenceOperator#parameter:Execute.Subtractor#1 hash: 442dd0d9b2f56b79 -->

```csharp
// ArcGIS: differenceOperator.execute(polygon1, polygon2). GeoBlazor: inject DifferenceOperator, then await Execute.
IGeometryWithoutMeshUnion? difference = await DifferenceOperator.Execute(polygon1, subtractor: polygon2);
```
