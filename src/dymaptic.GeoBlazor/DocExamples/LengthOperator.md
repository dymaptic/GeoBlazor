## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.LengthOperator#parameter:Execute.Options#1 hash: 7e376d689c6815aa -->

```csharp
// ArcGIS: lengthOperator.execute(polyline). GeoBlazor: inject LengthOperator, then await Execute.
double? length = await LengthOperator.Execute(polyline);

// The optional unit argument replaces the options object's unit.
double? kilometers = await LengthOperator.Execute(polyline, unit: Unit.Kilometers);
```
