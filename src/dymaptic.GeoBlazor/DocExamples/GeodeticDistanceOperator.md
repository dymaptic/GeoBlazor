## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodeticDistanceOperator#parameter:Execute.Options#1 hash: da941c69bbde754c -->

```csharp
// ArcGIS uses geodeticDistanceOperator.execute. GeoBlazor takes a Unit as an Execute option instead.
double? distance = await GeodeticDistanceOperator.Execute(
    polyline1, polyline2, new GeodeticDistanceOperatorOptions(Unit: Unit.Meters));
```
