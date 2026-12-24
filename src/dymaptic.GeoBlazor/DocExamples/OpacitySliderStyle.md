## Opacity slider track color from the renderer

<!-- key: dymaptic.GeoBlazor.Components.OpacitySliderStyle#class:OpacitySliderStyle#1 hash: 6afadd148dff4184 -->

```csharp
// ArcGIS takes the track fill color from the layer's renderer symbol, falling back to blue.
MapColor? symbolColor = (_featureLayer.Renderer as SimpleRenderer)?.Symbol?.Color;

await _opacitySliderWidget.SetSliderStyle(new OpacitySliderStyle(
    trackFillColor: symbolColor ?? new MapColor(0, 121, 193)));
```
