## Number field format in a field configuration

<!-- key: dymaptic.GeoBlazor.Components.NumberFieldFormat#class:NumberFieldFormat#1 hash: 62a07dd80138026c -->

```csharp
// ArcGIS: new NumberFieldFormat({ minimumFractionDigits, maximumFractionDigits, useGrouping }).
var numberFieldFormat = new NumberFieldFormat(
    minimumFractionDigits: 1,
    maximumFractionDigits: 3,
    useGrouping: Grouping.Never);

// The format hangs off a field configuration, which the layer takes as a list.
var numberFieldConfiguration = new FieldConfiguration(
    name: "voterCount",
    alias: "Voter Count",
    fieldFormat: numberFieldFormat);
```
