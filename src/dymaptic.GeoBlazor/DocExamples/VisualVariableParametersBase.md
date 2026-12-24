## Age renderer parameters from a CSV layer

<!-- key: dymaptic.GeoBlazor.Model.VisualVariableParametersBase#class:VisualVariableParametersBase#2 hash: 5156dda1e5fb37d2 -->

```csharp
// ArcGIS: colorRendererCreator.createAgeRenderer(ageParams). GeoBlazor: the same parameter bundle exists as
// ColorAgeRendererParameters, a VisualVariableParametersBase record; no creator call consumes it yet.
// csvLayer is the layer rendered by a <CSVLayer> child of Map.
ColorAgeRendererParameters ageParams = new(
    StartTime: new DateTime(2024, 1, 1),
    EndTime: DateTime.Now,
    Layer: csvLayer,
    LegendOptions: new RendererVisualVariableLegendOptions { Title = "Time since earthquake struck" });
```

## Age renderer parameters from date fields

<!-- key: dymaptic.GeoBlazor.Model.VisualVariableParametersBase#class:VisualVariableParametersBase#1 hash: 815a436012bb2002 -->

```csharp
// ArcGIS: startTime: "Due_Date", endTime: "Closed_Date" — field names rather than dates. GeoBlazor types both
// as DateTime, so the age is measured from actual dates and the field-name form has no equivalent.
ColorAgeRendererParameters ageParams = new(
    StartTime: new DateTime(2024, 1, 1),
    EndTime: DateTime.Now,
    Layer: featureLayer,
    Unit: SmartMappingTimeUnit.Days,
    Theme: ColorTheme.AboveAndBelow);
```
