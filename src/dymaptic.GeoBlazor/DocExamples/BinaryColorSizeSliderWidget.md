## Zoom to part of the slider range

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:ZoomOptions#1 hash: 147de76aeb05bc58 -->

```csharp
// ArcGIS: slider.zoomOptions = { min: 10, max: 25 }. The thumbs can then only reach that window,
// while the slider keeps its absolute min and max.
slider.ZoomOptions = new ZoomOptions(Min: 10, Max: 25);
```

## Take the stops from a renderer result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#parameter:UpdateFromRendererResult.HistogramResult#1 hash: 31e14cccd895ff3a -->

```csharp
// ArcGIS: univariateColorSizeRendererCreator.createContinuousRenderer(params) then histogram(…),
// and binaryColorSizeSlider.updateFromRendererResult(rendererResult, histogramResult). GeoBlazor has no
// renderer-creator wrapper, so the two results come from your own calls.
PredominanceRendererResult rendererResult =
    await myStatisticsService.BuildUnivariateColorSizeRenderer(parameters);

await featureLayer!.SetRenderer(rendererResult.Renderer);

HistogramResult histogramResult = await myStatisticsService.BuildHistogram(parameters);

await binaryColorSizeSlider!.UpdateFromRendererResult(rendererResult, histogramResult);
```

## Maximum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:Max#1 hash: 36473084d90c62cc -->

```csharp
binaryColorSizeSlider.Max = 150;
```

## Stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:Stops#1 hash: 4943fefb36624c56 -->

```csharp
// The two-color slider carries sizes only; each stop pairs a data value with a symbol size.
binaryColorSizeSlider.Stops = new List<SizeStop>
{
    new(Value: 8, Size: 7),
    new(Value: 15, Size: 3),
    new(Value: 40, Size: 17),
    new(Value: 64, Size: 30)
};
```

## Keep the size range when the handles move

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:PersistSizeRangeEnabled#1 hash: 4aaf840579bf8b85 -->

```csharp
binaryColorSizeSlider.PersistSizeRangeEnabled = true;
```

## Abbreviate the input values

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:InputFormatFunction#1 hash: 79f16f5a1eda8872 -->

```csharp
// A thumb at 1500 renders its input as 1.5k.
slider.OnInputFormatFunction = (value, type, index) => Task.FromResult(value switch
{
    >= 1_000_000 => (value / 1_000_000).ToString("0.##", CultureInfo.InvariantCulture) + "m",
    >= 100_000 => (value / 1_000).ToString("0.##", CultureInfo.InvariantCulture) + "k",
    >= 1_000 => (value / 1_000).ToString("0.#", CultureInfo.InvariantCulture) + "k",
    _ => value.ToString("0", CultureInfo.InvariantCulture)
});
```

## Precision

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:Precision#1 hash: 7e9b3c7d597efa23 -->

```csharp
// Rounds the stored thumb values to 7 decimal places.
slider.Precision = 7;
```

## Parse an abbreviated input value

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:InputParseFunction#1 hash: 8555a5151ca4b60d -->

```csharp
// The mirror of the input formatter: "1.5k" comes back as 1500 so the slider can use it.
// ParseAbbreviated is your own helper for the k and m suffixes.
slider.OnInputParseFunction = (value, type, index) => Task.FromResult(ParseAbbreviated(value));
```

## Sync the handles to the primary thumb

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:HandlesSyncedToPrimary#1 hash: 8a9136237e353a48 -->

```csharp
binaryColorSizeSlider.HandlesSyncedToPrimary = true;
```

## Show a histogram behind the slider

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:HistogramConfig#1 hash: a2187340327c5e02 -->

```csharp
// ArcGIS: histogram({ layer, field, numBins: 30 }), then slider.histogramConfig = { bins }.
HistogramResult histogramResult = await myStatisticsService.BuildHistogram(parameters);

slider.HistogramConfig = new HistogramConfig(bins: histogramResult.Bins);
```

## Round the thumb labels

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:LabelFormatFunction#1 hash: afad17d07cd7c52c -->

```csharp
// Only the value labels are rounded; the min and max labels keep their own formatting.
slider.OnLabelFormatFunction = (value, type, index) => Task.FromResult(
    type == SliderFormatType.Value
        ? value.ToString("0", CultureInfo.InvariantCulture)
        : value.ToString(CultureInfo.InvariantCulture));
```

## Rewrite the renderer from the slider

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#parameter:UpdateRenderer.Renderer#1 hash: b4544caecb88f19f -->

```csharp
// ArcGIS: binaryColorSizeSlider.updateRenderer(featureLayer.renderer) then assigns the result back.
if (featureLayer?.Renderer is ClassBreaksRenderer renderer)
{
    ClassBreaksRenderer? updatedRenderer = await binaryColorSizeSlider.UpdateRenderer(renderer);
    await featureLayer.SetRenderer(updatedRenderer);
}
```

## Zoom with a lower bound only

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:ZoomOptions#3 hash: b8066c9342a770da -->

```csharp
// Thumbs can only be moved above 10; the slider keeps its absolute min.
slider.ZoomOptions = new ZoomOptions(Min: 10);
```

## Minimum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:Min#1 hash: cdf44345772fc743 -->

```csharp
binaryColorSizeSlider.Min = -150;
```

## Disable zooming

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:ZoomOptions#2 hash: feced894833cf321 -->

```csharp
// ArcGIS: slider.zoomOptions = null.
slider.ZoomOptions = null;
```

## Zoom with an upper bound only

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BinaryColorSizeSliderWidget#property:ZoomOptions#4 hash: fed58facf3ad0e1a -->

```csharp
// Thumbs can only be moved below 25; the slider keeps its absolute max.
slider.ZoomOptions = new ZoomOptions(Max: 25);
```
