## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.AreaOperator#parameter:Execute.Options#1 hash: 98f177498a076efa -->

```csharp
// ArcGIS: areaOperator.execute(polygon). GeoBlazor: inject AreaOperator, then await Execute.
double? area = await AreaOperator.Execute(polygon);

// The optional unit argument replaces the options object's unit.
double? squareKilometers = await AreaOperator.Execute(polygon, unit: AreaUnit.SquareKilometers);
```
