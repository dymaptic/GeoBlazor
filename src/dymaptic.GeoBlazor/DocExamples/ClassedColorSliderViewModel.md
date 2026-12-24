## Classed color breaks

<!-- key: dymaptic.GeoBlazor.Components.ClassedColorSliderViewModel#property:Breaks#1 hash: b0691aefe98e98fa -->

```csharp
// ArcGIS autocasts each color array to a Color. MapColor takes the same channel values, and the
// slider's break list is set on its view model rather than on the slider.
var viewModel = new ClassedColorSliderViewModel
{
    Breaks =
    [
        new ColorBreak(min: 0, max: 20, color: new MapColor(0, 0, 30)),
        new ColorBreak(min: 20, max: 40, color: new MapColor(0, 0, 100)),
        new ColorBreak(min: 40, max: 60, color: new MapColor(0, 0, 180)),
        new ColorBreak(min: 60, max: 80, color: new MapColor(0, 0, 255))
    ]
};
```
