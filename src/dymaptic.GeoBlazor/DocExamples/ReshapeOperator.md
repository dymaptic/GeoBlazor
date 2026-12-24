## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.ReshapeOperator#parameter:Execute.Reshaper#1 hash: 5b01fd0b5238eef6 -->

```csharp
// ArcGIS: reshapeOperator.execute(polygon, reshaperPolyline). GeoBlazor: inject ReshapeOperator, then await Execute.
Geometry? reshapedPolygon = await ReshapeOperator.Execute(polygon, reshaper: reshaperPolyline);
```
