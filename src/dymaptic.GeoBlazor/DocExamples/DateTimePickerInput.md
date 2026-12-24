## Date and time bounds

<!-- key: dymaptic.GeoBlazor.Components.DateTimePickerInput#class:DateTimePickerInput#1 hash: 3d95215cf766defc -->

```csharp
// ArcGIS passes epoch milliseconds; GeoBlazor takes the same instants as DateTime values.
var dateTimePickerInput = new DateTimePickerInput(
    includeTime: true,
    min: DateTimeOffset.FromUnixTimeMilliseconds(1547678342000).DateTime,
    max: DateTimeOffset.FromUnixTimeMilliseconds(1610836742000).DateTime);
```
