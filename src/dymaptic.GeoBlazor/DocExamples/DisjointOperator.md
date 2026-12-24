## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.DisjointOperator#parameter:Execute.Geometry2#1 hash: 230fd17f37d6dfdf -->

```csharp
// ArcGIS: disjointOperator.execute(polygon1, polygon2). GeoBlazor: inject DisjointOperator, then await Execute.
// The result is the opposite of ContainsOperator.
bool? disjoint = await DisjointOperator.Execute(polygon1, polygon2);
```
