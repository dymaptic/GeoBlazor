## Stops combining color and size

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSizeSliderWidget#property:Stops#1 hash: 01ce9a6a5f0b504e -->

```csharp
// A ColorSizeStop carries both the size and the color for one value of the field.
colorSizeSlider.Stops = new List<ColorSizeStop>
{
    new(value: colorSizeSlider.Min, size: 2, color: new MapColor([240, 240, 240, 1])),
    new(value: colorSizeSlider.Max, size: 24, color: new MapColor([0, 0, 255, 1]))
};
```

## Sync the handles and keep the size range

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSizeSliderWidget#property:HandlesSyncedToPrimary#1 hash: 1d0e33b9f3b7e073 -->

```razor
<ColorSizeSliderWidget Min="-150" Max="150"
                       PrimaryHandleEnabled="true"
                       HandlesSyncedToPrimary="true"
                       PersistSizeRangeEnabled="true" />
```

## Maximum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSizeSliderWidget#property:Max#1 hash: 285ea3eb99312561 -->

```csharp
colorSizeSlider.Max = 150;
```

## Minimum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSizeSliderWidget#property:Min#1 hash: 3d1ad0128fa41869 -->

```csharp
colorSizeSlider.Min = -150;
```

## Keep the size range when the handles move

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSizeSliderWidget#property:PersistSizeRangeEnabled#1 hash: bd616a0d423bbaeb -->

```razor
<ColorSizeSliderWidget PrimaryHandleEnabled="true" PersistSizeRangeEnabled="true" />
```

## Rewrite the renderer's visual variables

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSizeSliderWidget#parameter:UpdateVisualVariables.Variables#1 hash: db9dcfbb4491d7a3 -->

```csharp
// ArcGIS assigns the slider's updated visual variables back onto a cloned renderer.
if (featureLayer?.Renderer is ClassBreaksRenderer renderer && renderer.VisualVariables is not null)
{
    IReadOnlyList<VisualVariable>? updated =
        await colorSizeSlider.UpdateVisualVariables((IReadOnlyCollection<VisualVariable>)renderer.VisualVariables);

    renderer.VisualVariables = updated!;
    await featureLayer.SetRenderer(renderer);
}
```

## Take the stops from a renderer result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSizeSliderWidget#parameter:UpdateFromRendererResult.HistogramResult#1 hash: 496813a6aa8802fc -->

```csharp
// ArcGIS: colorAndSizeRendererCreator.createContinuousRenderer(params) then histogram({ …numBins: 30 }),
// and colorSizeSlider.updateFromRendererResult(rendererResult, histogramResult). GeoBlazor has no
// renderer-creator wrapper, so the two results come from your own calls.
PredominanceRendererResult rendererResult =
    await myStatisticsService.BuildColorSizeRenderer(parameters);

await featureLayer!.SetRenderer(rendererResult.Renderer);

HistogramResult histogramResult = await myStatisticsService.BuildHistogram(parameters);

await colorSizeSlider!.UpdateFromRendererResult(rendererResult, histogramResult);
```
