## Update the renderer when a thumb moves

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSliderWidget#event:ThumbChange#1 hash: 303da7c1a4e5147c -->

```razor
@* ArcGIS listens for arcgisThumbChange and arcgisThumbDrag on the element. GeoBlazor raises the same
   two events as OnThumbChange and OnThumbDrag. *@
<ColorSliderWidget @ref="colorSlider" Min="-150" Max="150"
                   OnThumbChange="UpdateLayerRenderer"
                   OnThumbDrag="UpdateLayerRenderer" />

@code {
    private ColorSliderWidget? colorSlider;

    private async Task UpdateLayerRenderer(SliderThumbChangeEvent thumbChangeEvent)
    {
        if (featureLayer?.Renderer is not ClassBreaksRenderer renderer)
        {
            return;
        }

        // The slider's stops are the new color ramp for the first color visual variable.
        var colorVariable = new ColorVariable(stops: colorSlider!.Stops);
        renderer.VisualVariables = [colorVariable];

        await featureLayer.SetRenderer(renderer);
    }
}
```

## Maximum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSliderWidget#property:Max#1 hash: 4a632c016ef9cc19 -->

```csharp
colorSlider.Max = 150;
```

## Stops spanning the slider range

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSliderWidget#property:Stops#1 hash: a4982631ac40d016 -->

```csharp
// ArcGIS builds the stops from colorSlider.min and colorSlider.max. The same values work in C#;
// MapColor takes an rgba array the way new Color([…]) does.
colorSlider.Stops = new List<ColorStop>
{
    new(value: colorSlider.Min, color: new MapColor([0, 255, 0, 1])),
    new(value: (colorSlider.Max + colorSlider.Min) / 2, color: new MapColor([255, 255, 255, 1])),
    new(value: colorSlider.Max, color: new MapColor([255, 0, 0, 1]))
};
```

## Minimum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSliderWidget#property:Min#1 hash: b7cceb963b1d8af5 -->

```csharp
colorSlider.Min = -150;
```

## Sync the handles to the primary thumb

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSliderWidget#property:HandlesSyncedToPrimary#1 hash: b9d27cd624a91e6e -->

```razor
<ColorSliderWidget Min="-150" Max="150" PrimaryHandleEnabled="true" HandlesSyncedToPrimary="true" />
```

## Take the stops from a renderer result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ColorSliderWidget#parameter:UpdateFromRendererResult.HistogramResult#1 hash: eac1bf153f0460f0 -->

```csharp
// ArcGIS: colorRendererCreator.createContinuousRenderer(params) then histogram({ …numBins: 30 }),
// and colorSlider.updateFromRendererResult(rendererResult, histogramResult). GeoBlazor has no
// renderer-creator wrapper, so the two results come from your own calls; the slider takes them as they are.
ContinuousRendererResult rendererResult = await myStatisticsService.BuildContinuousRenderer(parameters);
await featureLayer.SetRenderer(rendererResult.Renderer);

HistogramResult histogramResult = await myStatisticsService.BuildHistogram(parameters);

await colorSlider.UpdateFromRendererResult(rendererResult, histogramResult);
```
