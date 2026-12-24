## Update from a renderer result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SizeSliderWidget#parameter:UpdateFromRendererResult.HistogramResult#1 hash: 9ee49972d9beca8d -->

```csharp
// ArcGIS builds the renderer and histogram with the smart mapping modules, then hands both to the slider.
// GeoBlazor exposes the same call; the renderer result comes from the smart mapping call in your app.
featureLayer.Renderer = rendererResult.Renderer;

await sizeSlider.UpdateFromRendererResult(rendererResult, histogramResult);
```

## Update a visual variable

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SizeSliderWidget#parameter:UpdateVisualVariable.SizeVariable#1 hash: 87ef1eb756d63fc7 -->

```csharp
// ArcGIS clones the renderer and rewrites its first visual variable. GeoBlazor returns the updated variable.
if (featureLayer.Renderer?.VisualVariables?.FirstOrDefault() is SizeVariable sizeVariable)
{
    SizeVariable? updated = await sizeSlider.UpdateVisualVariable(sizeVariable);

    if (updated is not null)
    {
        renderer.VisualVariables = [updated];
    }
}
```

## Max

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SizeSliderWidget#property:Max#1 hash: 90fd84d8c4ece5d0 -->

```razor
<SizeSliderWidget Min="-150" Max="150" />
```

## Min

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SizeSliderWidget#property:Min#1 hash: b8028ef1a8cbcc69 -->

```razor
<SizeSliderWidget Min="-150" />
```

## Slider style

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SizeSliderWidget#property:SliderStyle#1 hash: 951d6d9662b8b976 -->

```csharp
sizeSlider.SliderStyle = new SizeSliderStyle(
    trackFillColor: rendererResult.Renderer.ClassBreakInfos?[0].Symbol?.Color ?? new MapColor(149, 149, 149),
    trackBackgroundColor: new MapColor(224, 224, 224));
```

## Stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SizeSliderWidget#property:Stops#1 hash: 9d5a1ad12f27c492 -->

```razor
<SizeSliderWidget>
    <SizeStop Value="0" Size="4" />
    <SizeStop Value="100" Size="8" />
    <SizeStop Value="1000" Size="16" />
    <SizeStop Value="10000" Size="32" />
</SizeSliderWidget>
```
