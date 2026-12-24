## Breaks

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedColorSliderWidget#property:Breaks#1 hash: 06e91e3ff86e1584 -->

```csharp
classedColorSlider.Breaks = new List<ColorBreak>
{
    new(min: 0, max: 15, color: new MapColor([255, 200, 210])),
    new(min: 15, max: 30, color: new MapColor([255, 160, 170])),
    new(min: 30, max: 45, color: new MapColor([255, 110, 120])),
    new(min: 45, max: 60, color: new MapColor([240, 70, 70]))
};
```

## Minimum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedColorSliderWidget#property:Min#1 hash: 921d4462ddc439d7 -->

```csharp
classedColorSlider.Min = -150;
```

## Maximum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedColorSliderWidget#property:Max#1 hash: 9695212403661c8e -->

```csharp
classedColorSlider.Max = 150;
```

## Rewrite the renderer's class breaks

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedColorSliderWidget#parameter:UpdateClassBreakInfos.BreakInfos#1 hash: f2976f354d0e4507 -->

```csharp
// ArcGIS pulls the renderer's classBreakInfos through the slider and assigns the result back.
if (featureLayer?.Renderer is ClassBreaksRenderer renderer)
{
    ClassBreakInfo[]? updatedClassBreakInfos =
        await classedColorSlider.UpdateClassBreakInfos(renderer.ClassBreakInfos!);

    renderer.ClassBreakInfos = updatedClassBreakInfos!;
    await featureLayer.SetRenderer(renderer);
}
```

## Take the breaks from a renderer result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ClassedColorSliderWidget#parameter:UpdateFromRendererResult.HistogramResult#1 hash: 01e6dd2f29031779 -->

```csharp
// ArcGIS: colorRendererCreator.createClassBreaksRenderer(params) then histogram({ …numBins: 30 }),
// and classedColorSlider.updateFromRendererResult(rendererResult, histogramResult). GeoBlazor has no
// renderer-creator wrapper, so the two results come from your own calls.
ColorClassBreaksRendererResult rendererResult =
    await myStatisticsService.BuildClassBreaksRenderer(parameters);

await featureLayer!.SetRenderer(rendererResult.Renderer);

HistogramResult histogramResult = await myStatisticsService.BuildHistogram(parameters);

await classedColorSlider!.UpdateFromRendererResult(rendererResult, histogramResult);
```
