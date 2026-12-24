## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.DistanceOperator#parameter:Execute.Options#1 hash: 9b2e335e19ea39c9 -->

```csharp
// ArcGIS: distanceOperator.execute(point1, point2). GeoBlazor: inject DistanceOperator, then await Execute.
double? distance = await DistanceOperator.Execute(point1, point2);

// The optional unit argument replaces the options object's unit.
double? kilometers = await DistanceOperator.Execute(point1, point2, unit: Unit.Kilometers);
```
