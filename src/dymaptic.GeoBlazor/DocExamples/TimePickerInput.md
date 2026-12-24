## Time picker with constraints

<!-- key: dymaptic.GeoBlazor.Components.TimePickerInput#class:TimePickerInput#1 hash: 193fc4b30d7521e2 -->

```csharp
// The minimum time input allowed, equating to 2:15 PM (14th hour).
// The maximum time input allowed, equating to 8:10 PM (20th hour), 15 seconds.
var timePickerInput = new TimePickerInput(
    min: "14:15:00",
    max: "20:10:15",
    timeResolution: TimeResolution.Minutes
);
```
