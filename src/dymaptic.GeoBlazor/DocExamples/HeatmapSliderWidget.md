## Stops from a heatmap renderer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HeatmapSliderWidget#property:Stops#1 hash: bc9e184dcf7cfc1a -->

```csharp
// ArcGIS copies rendererResult.renderer.colorStops onto the slider. The heatmap renderer exposes the
// same list in GeoBlazor, so the assignment is the same.
if (featureLayer?.Renderer is HeatmapRenderer renderer)
{
    heatmapSlider.Stops = renderer.ColorStops;
}
```
