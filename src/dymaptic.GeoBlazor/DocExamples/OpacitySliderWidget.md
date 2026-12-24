## Update from a visual variable result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.OpacitySliderWidget#parameter:UpdateFromVisualVariableResult.HistogramResult#1 hash: ae170344597f0fc7 -->

```csharp
// ArcGIS builds the opacity variable and histogram with the smart mapping modules and then hands both to the
// slider. GeoBlazor exposes the same call; the variable result comes from the smart mapping call in your app.
await opacitySlider.UpdateFromVisualVariableResult(variableResult, histogramResult);
```

## Max

<!-- key: dymaptic.GeoBlazor.Components.Widgets.OpacitySliderWidget#property:Max#1 hash: 693de44059142fb1 -->

```razor
<OpacitySliderWidget Max="75" />
```

## Min

<!-- key: dymaptic.GeoBlazor.Components.Widgets.OpacitySliderWidget#property:Min#1 hash: dd61f60fc984bb73 -->

```razor
<OpacitySliderWidget Min="25" />
```

## Stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.OpacitySliderWidget#property:Stops#1 hash: 5668f184b8a34eee -->

```csharp
// ArcGIS clones the renderer, copies opacitySlider.stops onto its visual variable and reassigns the renderer.
// GeoBlazor reads the stops off the slider and hands them to a new variable.
if (featureLayer.Renderer is SimpleRenderer renderer && opacitySlider.Stops is { } stops)
{
    renderer.VisualVariables = [new OpacityVariable(stops: stops)];
}
```
