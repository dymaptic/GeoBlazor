## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.ShapePreservingProjectOperator#parameter:Execute.Options#1 hash: 4dbaf8c7ef5f4854 -->

```csharp
// ArcGIS loads the module first. GeoBlazor's Execute initializes the operator itself.
IGeometryWithoutMeshUnion? projected =
    await ShapePreservingProjectOperator.Execute(polyline, spatialReference);
```
