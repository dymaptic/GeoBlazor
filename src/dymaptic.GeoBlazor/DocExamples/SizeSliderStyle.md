## Slider style with custom colors

<!-- key: dymaptic.GeoBlazor.Components.SizeSliderStyle#class:SizeSliderStyle#1 hash: c66171f453c9dd7a -->

```csharp
// Set custom track colors on a classed size slider
var sliderStyle = new SizeSliderStyle(
    trackFillColor: rendererResult.Renderer.ClassBreakInfos[0].Symbol.Color ?? new MapColor(149, 149, 149),
    trackBackgroundColor: new MapColor(224, 224, 224)
);

await classedSizeSlider.SetSliderStyle(sliderStyle);
```
