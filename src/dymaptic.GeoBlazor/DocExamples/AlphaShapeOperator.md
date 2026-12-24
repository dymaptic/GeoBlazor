## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.AlphaShapeOperator#parameter:Execute.Alpha#1 hash: 3361799058b12eda -->

```csharp
// ArcGIS: alphaShapeOperator.execute(geometry, 100). GeoBlazor: inject AlphaShapeOperator, then await Execute.
ExecuteResult? result = await AlphaShapeOperator.Execute(multipoints, alpha: 100);
Polygon? alphaShape = result?.AlphaShape;
```
