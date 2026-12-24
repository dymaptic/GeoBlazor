## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.IsNearOperator#parameter:Execute.Options#1 hash: 771fc5f1e92dace9 -->

```csharp
// ArcGIS: isNearOperator.execute(point, polyline, 100). GeoBlazor: inject IsNearOperator, then await Execute.
bool? isNear = await IsNearOperator.Execute(point, polyline, distance: 100, unit: Unit.Meters);
```
