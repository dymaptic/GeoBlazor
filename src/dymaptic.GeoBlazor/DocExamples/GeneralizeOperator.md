## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeneralizeOperator#parameter:Execute.Options#1 hash: 44d8daa08ab69256 -->

```csharp
// ArcGIS: generalizeOperator.execute(polyline, 10). GeoBlazor: inject GeneralizeOperator, then await Execute.
IGeometryWithoutMeshUnion? generalized = await GeneralizeOperator.Execute(polyline, maxDeviation: 10);
```
