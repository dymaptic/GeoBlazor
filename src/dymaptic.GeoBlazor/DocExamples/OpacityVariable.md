## Opacity visual variable with stops

<!-- key: dymaptic.GeoBlazor.Components.OpacityVariable#class:OpacityVariable#1 hash: 7d6c9743705e52c7 -->

```csharp
// ArcGIS: { type: "opacity", field: "PERCENTAGE", stops: [{ value, opacity }] }.
// GeoBlazor takes the same parts, and the stops are typed records.
var opacityVisualVariable = new OpacityVariable(
    field: "PERCENTAGE",
    stops:
    [
        new OpacityStop(value: 0, opacity: 0.1),
        new OpacityStop(value: 100, opacity: 1)
    ]);

await renderer.AddToVisualVariables(opacityVisualVariable);
```

## Opacity visual variable with an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.OpacityVariable#class:OpacityVariable#2 hash: 1bfcd2ec8cc9c267 -->

```csharp
// ArcGIS: an opacity variable driven by valueExpression instead of a field.
var opacityVisualVariable = new OpacityVariable(
    valueExpression: "( $feature.TOT_VOTES / $feature.REG_VOTERS ) * 100",
    stops:
    [
        new OpacityStop(value: 30, opacity: 0.15),
        new OpacityStop(value: 70, opacity: 0.15)
    ]);

await renderer.AddToVisualVariables(opacityVisualVariable);
```
