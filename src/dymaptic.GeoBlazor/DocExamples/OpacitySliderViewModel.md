## Opacity slider stops from a continuous renderer

<!-- key: dymaptic.GeoBlazor.Components.OpacitySliderViewModel#property:Stops#1 hash: 08b3b9832edcc385 -->

```csharp
// ArcGIS: opacityVariableCreator.createContinuousRenderer(...) then
// new OpacitySliderVM({ stops: opacityResponse.visualVariable.stops }).
// GeoBlazor has no smart-mapping creator; when your own code has the variable's stops,
// hand them to the slider widget's view model.
IReadOnlyList<OpacityStop>? stops = opacityVariable.Stops;

await opacitySliderViewModel.SetStops(stops);
```
