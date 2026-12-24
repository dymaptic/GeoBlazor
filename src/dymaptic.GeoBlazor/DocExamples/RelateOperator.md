## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.RelateOperator#parameter:Execute.Relation#1 hash: 0f09e78255f28164 -->

```csharp
// ArcGIS: relateOperator.execute(polygon, polyline, "TTTFFTFFT"). GeoBlazor passes the DE-9IM string the same way.
bool? isRelated = await RelateOperator.Execute(polygon, polyline, relation: "TTTFFTFFT");
```
