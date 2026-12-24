## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.SymmetricDifferenceOperator#parameter:Execute.RightGeometry#1 hash: 05d9cce48b1dd0ea -->

```csharp
// ArcGIS: symmetricDifferenceOperator.execute(polygon1, polygon2). GeoBlazor: inject the operator, then await Execute.
IGeometryWithoutMeshUnion? differencePolygon =
    await SymmetricDifferenceOperator.Execute(leftGeometry: polygon1, rightGeometry: polygon2);
```
