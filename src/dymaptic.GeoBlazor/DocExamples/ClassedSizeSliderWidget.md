## Breaks

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedSizeSliderWidget#property:Breaks#1 hash: 084f22fbe6f789e7 -->

```csharp
classedSizeSlider.Breaks = new List<SizeBreak>
{
    new(min: 0, max: 20, size: 6),
    new(min: 20, max: 40, size: 12),
    new(min: 40, max: 60, size: 24),
    new(min: 60, max: 80, size: 48)
};
```

## Minimum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedSizeSliderWidget#property:Min#1 hash: 4eabf2c1457a1e92 -->

```csharp
classedSizeSlider.Min = -150;
```

## Maximum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedSizeSliderWidget#property:Max#1 hash: 815234989173f223 -->

```csharp
classedSizeSlider.Max = 150;
```

## Rewrite the renderer's class breaks

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedSizeSliderWidget#parameter:UpdateClassBreakInfos.BreakInfos#1 hash: 6e8321289899e83a -->

```csharp
// ArcGIS pulls the renderer's classBreakInfos through the slider and assigns the result back.
if (featureLayer?.Renderer is ClassBreaksRenderer renderer)
{
    ClassBreakInfo[]? updatedClassBreakInfos =
        await classedSizeSlider.UpdateClassBreakInfos(renderer.ClassBreakInfos!);

    renderer.ClassBreakInfos = updatedClassBreakInfos!;
    await featureLayer.SetRenderer(renderer);
}
```

## Take the breaks from a renderer result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedSizeSliderWidget#parameter:UpdateFromRendererResult.HistogramResult#1 hash: 3918f0718b8abfa5 -->

```csharp
// ArcGIS: sizeRendererCreator.createClassBreaksRenderer(params) then histogram({ …numBins: 30 }),
// and classedSizeSlider.updateFromRendererResult(rendererResult, histogramResult). GeoBlazor has no
// renderer-creator wrapper, so the two results come from your own calls.
ColorClassBreaksRendererResult rendererResult =
    await myStatisticsService.BuildClassBreaksRenderer(parameters);

await featureLayer!.SetRenderer(rendererResult.Renderer);

HistogramResult histogramResult = await myStatisticsService.BuildHistogram(parameters);

await classedSizeSlider!.UpdateFromRendererResult(rendererResult, histogramResult);
```
