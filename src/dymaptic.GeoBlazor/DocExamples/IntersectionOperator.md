## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.IntersectionOperator#parameter:Execute.Geometry2#1 hash: 63610c5ca3672d36 -->

```csharp
// ArcGIS: intersectionOperator.execute(polygon1, polygon2). GeoBlazor: inject IntersectionOperator, then await Execute.
IGeometryWithoutMeshUnion? intersection = await IntersectionOperator.Execute(polygon1, polygon2);
```
