## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodeticDensifyOperator#parameter:Execute.Options#1 hash: d438697c6c74c8e0 -->

```csharp
// ArcGIS loads the module first. GeoBlazor's Execute initializes the operator itself.
IGeometryWithoutMeshUnion? densified = await GeodeticDensifyOperator.Execute(polyline, maxSegmentLength: 100);
```
