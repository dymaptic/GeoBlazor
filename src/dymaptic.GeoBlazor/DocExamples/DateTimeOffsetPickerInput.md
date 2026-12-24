## Date and time range with a UTC offset

<!-- key: dymaptic.GeoBlazor.Components.DateTimeOffsetPickerInput#class:DateTimeOffsetPickerInput#1 hash: 9fa8cedd3e566e15 -->

```csharp
// ArcGIS: new DateTimeOffsetPickerInput({ min, max, includeTimeOffset }). GeoBlazor keeps the bounds as
// offset-qualified ISO strings, which carry the time zone the sample describes.
var dateTimeOffsetPickerInput = new DateTimeOffsetPickerInput(
    includeTimeOffset: true,
    min: "2020-03-15T14:30-05:00",
    max: "2020-04-15T00:00-08:00");
```
