## Age renderer with a legend title

<!-- key: dymaptic.GeoBlazor.Model.VisualVariableParamsBase#class:VisualVariableParamsBase#2 hash: 5cd8a4514537d47c -->

```csharp
// ArcGIS: ageParams { layer, view, startTime, endTime, legendOptions }. GeoBlazor: VisualVariableParamsBase
// holds the shared options; the time fields live on the age params record derived from it.
var parameters = new ColorAgeRendererParameters(
    Layer: featureLayer,
    StartTime: new DateTime(2024, 1, 1),
    EndTime: DateTime.Now,
    LegendOptions: new RendererVisualVariableLegendOptions { Title = "Time since earthquake struck" });
```

## Age renderer from two date fields

<!-- key: dymaptic.GeoBlazor.Model.VisualVariableParamsBase#class:VisualVariableParamsBase#1 hash: dc234eba1f987dda -->

```csharp
// ArcGIS: startTime and endTime may name the fields Due_Date and Closed_Date. GeoBlazor:
// ColorAgeRendererParameters takes DateTime values, so pass the window and name the unit.
var parameters = new ColorAgeRendererParameters(
    Layer: featureLayer,
    StartTime: new DateTime(2022, 1, 1),
    EndTime: new DateTime(2022, 3, 31),
    Unit: SmartMappingTimeUnit.Days);
```
