## Abbreviated input labels on a smart mapping slider

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:InputFormatFunction#1 hash: 89b3ead8e1dc2469 -->

```csharp
// Formats the slider input to abbreviated numbers with units:
// a thumb at position 1500 renders with an input label of 1.5k.
var viewModel = new SmartMappingSliderViewModel
{
    InputFormatFunction = new InputFormatFunction(
        onInputFormatFunctionLabelFormatFunction: (value, type, index) => Task.FromResult(
            value >= 1000000
                ? $"{value / 1000000:0.#}M"
                : value >= 1000
                    ? $"{value / 1000:0.#}k"
                    : $"{value:0}"))
};
```

## Abbreviated input labels set through the setter

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:InputFormatFunction#2 hash: f0d68ab8347574fa -->

```csharp
// ArcGIS: slider.inputFormatFunction = (value, type) => …. GeoBlazor pushes the function to the
// rendered slider with the awaited setter, after assigning it.
var formatter = new InputFormatFunction(
    onInputFormatFunctionLabelFormatFunction: (value, type, index) => Task.FromResult(
        value >= 1000 ? $"{value / 1000:0.#}k" : $"{value:0}"));

viewModel.InputFormatFunction = formatter;
await viewModel.SetInputFormatFunction(formatter);
```

## Parse an abbreviated slider input

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:InputParseFunction#1 hash: 64823229f83310f8 -->

```csharp
// Parses the slider input (a string value) into the number the slider understands.
// This assumes the slider was configured with an InputFormatFunction, so "1.5k" parses to 1500.
viewModel.OnInputParseFunction = (value, type, index) =>
{
    string prefix = value[..^1];
    char finalChar = value[^1];

    if (!double.TryParse(prefix, out double valuePrefix))
    {
        return Task.FromResult(double.NaN);
    }

    return Task.FromResult(finalChar switch
    {
        'k' => valuePrefix * 1000,
        'M' => valuePrefix * 1000000,
        _ => valuePrefix
    });
};
```

## Parse an abbreviated slider input through the setter

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:InputParseFunction#2 hash: ad4690b2a82fa1aa -->

```csharp
// ArcGIS: slider.inputParseFunction = (value, type, index) => …. GeoBlazor takes the expression
// directly; the library marshals it to JavaScript for the slider.
viewModel.OnInputParseFunction = (value, type, index) =>
    Task.FromResult(double.Parse(value.TrimEnd('k')) * (value.EndsWith('k') ? 1000 : 1));
```

## Round thumb labels to whole numbers

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:LabelFormatFunction#1 hash: 82919253d3148b79 -->

```csharp
// For thumb values, rounds each label to whole numbers.
viewModel.OnLabelFormatFunction = (value, type, index) =>
    Task.FromResult($"{Math.Round(value):0}");
```

## Zoom the slider between two values

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:ZoomOptions#1 hash: 654fab0129f50c52 -->

```csharp
// Zooms the slider so thumbs can only move between 10 and 25, while the slider keeps its
// absolute minimum and maximum values.
viewModel.ZoomOptions = new ZoomOptions(Min: 10, Max: 25);
await viewModel.SetZoomOptions(viewModel.ZoomOptions);
```

## Disable zooming on the slider

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:ZoomOptions#2 hash: 5cef80df0887d936 -->

```csharp
// Disables zooming on the slider.
viewModel.ZoomOptions = null;
await viewModel.SetZoomOptions(null);
```

## Zoom the slider above a value

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:ZoomOptions#3 hash: 1292700924a619f9 -->

```csharp
// Zooms the slider so thumbs can only move above 10, while the slider keeps its absolute minimum.
viewModel.ZoomOptions = new ZoomOptions(Min: 10);
await viewModel.SetZoomOptions(viewModel.ZoomOptions);
```

## Zoom the slider below a value

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:ZoomOptions#4 hash: f64e97f6d947dbcb -->

```csharp
// Zooms the slider so thumbs can only move below 25, while the slider keeps its absolute maximum.
viewModel.ZoomOptions = new ZoomOptions(Max: 25);
await viewModel.SetZoomOptions(viewModel.ZoomOptions);
```

## Zoom the slider to the thumb positions with padding

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:ZoomOptions#5 hash: 4f9df92c3d56159a -->

```csharp
// ArcGIS wires this to a zoom-in button's click handler and reads slider.values, slider.min and
// slider.max. GeoBlazor awaits the same values off the view model; a Blazor button calls this method.
IReadOnlyList<double>? values = viewModel.Values;
double? unzoomedMin = await viewModel.GetUnzoomedMin();
double? unzoomedMax = await viewModel.GetUnzoomedMax();

if (values is { Count: >= 2 } && unzoomedMin is not null && unzoomedMax is not null)
{
    double lowerThumb = values[0];
    double upperThumb = values[1];
    double padding = (upperThumb - lowerThumb) * 0.3;

    double zoomMin = Math.Max(lowerThumb - padding, unzoomedMin.Value);
    double zoomMax = Math.Min(upperThumb + padding, unzoomedMax.Value);

    await viewModel.SetZoomOptions(new ZoomOptions(Min: zoomMin, Max: zoomMax));
}
```

## Turn off slider zooming

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingSliderViewModel#property:ZoomingEnabled#1 hash: d64c02874081d5c2 -->

```csharp
// Disables zooming on the slider.
viewModel.ZoomingEnabled = false;
await viewModel.SetZoomingEnabled(false);
```
