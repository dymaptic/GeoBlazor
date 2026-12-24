## Continuous color stops from a renderer

<!-- key: dymaptic.GeoBlazor.Components.ColorSliderViewModel#property:Stops#1 hash: b0b7434fa7e61f2b -->

```csharp
// ArcGIS: colorRendererCreator.createContinuousRenderer(…) followed by a ColorSliderVM built from
// colorResponse.visualVariable.stops. GeoBlazor's color slider view model takes the same stop list.
var viewModel = new ColorSliderViewModel
{
    Stops =
    [
        new ColorStop(value: 30, color: new MapColor("#fffcd4")),
        new ColorStop(value: 6000, color: new MapColor("#0d2644"))
    ]
};
```
