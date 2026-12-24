## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodeticLengthOperator#parameter:Execute.Options#1 hash: 9c3f9cf480e2e797 -->

```csharp
// ArcGIS uses geodeticLengthOperator.execute. GeoBlazor takes the unit in an options record.
double? length = await GeodeticLengthOperator.Execute(
    polyline, new GeodeticLengthOperatorOptions(Unit: Unit.Kilometers));
```
