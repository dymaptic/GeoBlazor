## Filter the layer view from a bar

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:BarCreatedFunction#1 hash: 26adaa7ad3dd13b5 -->

```csharp
// The slider is captured with @ref; the layer view comes from the layer's OnLayerViewCreate event.
FeatureLayerView layerView = (FeatureLayerView)await view.WhenLayerView(layer);

// ArcGIS attaches focus and blur listeners to each bar element. GeoBlazor hands the same element to
// the callback, and the filter is the part worth showing: the bar under focus filters the layer view.
slider.OnBarCreatedFunction = async (index, element) =>
{
    Bin bin = slider.Bins![index];

    await layerView.SetFilter(new LayerFeatureFilter(
        Where: $"POPULATION >= {bin.MinValue} AND POPULATION < {bin.MaxValue}"));
};
```

## Values and range type

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:Values#1 hash: 4babcc5e76bdb6b7 -->

```razor
@* ArcGIS: new HistogramRangeSlider({ min, max, values, rangeType }). GeoBlazor: widget parameters. *@
<HistogramRangeSliderWidget Min="20" Max="100" Values="@(new[] { 50.4331 })"
                            RangeType="RangeType.AtLeast" />
```

## Precision of the thumb label

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:Precision#1 hash: 4c8bfc8a48adad36 -->

```csharp
var slider = new HistogramRangeSliderWidget { Min = 20, Max = 100 };

// Precision keeps the stored value at 50.4331 while the label shows 50.43.
slider.Values = new List<double> { 50.4331 };
slider.Precision = 2;
```

## Data lines at standard deviations

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:DataLines#2 hash: 5397f1320fa3eda5 -->

```csharp
// The slider is captured with @ref. ArcGIS maps smartMappingUtils.getDeviationValues onto data lines;
// the same loop builds them here.
double standardDeviation = 12.5;
double average = 34.5;
int deviationCount = 2;

slider.DataLines = Enumerable.Range(1, deviationCount)
    .SelectMany(deviation => new[]
    {
        new HistogramDataLine(Value: average - deviation * standardDeviation),
        new HistogramDataLine(Value: average + deviation * standardDeviation)
    })
    .ToList();
```

## Standard deviation

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:StandardDeviation#1 hash: 84f0a543987cadf8 -->

```csharp
// The slider is captured with @ref. ArcGIS copies stats.stddev from summaryStatistics; GeoBlazor takes
// the number your own call returned.
double standardDeviation = 12.5;
slider.StandardDeviation = standardDeviation;
```

## Bins

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:Bins#2 hash: 862437e3b662d33f -->

```csharp
var slider = new HistogramRangeSliderWidget
{
    Bins = new List<Bin>
    {
        new(minValue: 0, maxValue: 10, count: 4),
        new(minValue: 10.1, maxValue: 20, count: 14),
        new(minValue: 20.1, maxValue: 30, count: 9),
        new(minValue: 30.1, maxValue: 40, count: 34),
        new(minValue: 40.1, maxValue: 50, count: 351),
        new(minValue: 50.1, maxValue: 60, count: 100),
        new(minValue: 60.1, maxValue: 70, count: 1)
    }
};
```

## Round the thumb label

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:LabelFormatFunction#1 hash: 708c60a642d322a7 -->

```csharp
// The slider is captured with @ref. ArcGIS: slider.labelFormatFunction = (value, type) => ...
// The stored value keeps the full precision; only the label is rounded.
slider.OnLabelFormatFunction = (value, type, index) =>
    Task.FromResult(Math.Round(value).ToString(CultureInfo.InvariantCulture));
```

## Average

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:Average#1 hash: 9f4cdbd49c4a8f8d -->

```csharp
// The slider is captured with @ref. ArcGIS copies response.statistics.avg from a smart mapping call;
// GeoBlazor takes the number your own statistics query returned.
double average = 34.5;
slider.Average = average;
```

## React to each data line

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:DataLineCreatedFunction#1 hash: b837acf9f30e5738 -->

```csharp
// The slider is captured with @ref. ArcGIS sets an SVG attribute and a CSS class on the line element.
// Blazor cannot restyle an SVG node from C#, so the styling belongs in the page's CSS; the callback is
// where to react to each line.
slider.OnDataLineCreatedFunction = (lineElement, labelElement, index) =>
{
    Console.WriteLine($"Data line {index} created");

    return Task.CompletedTask;
};
```

## Bins from a histogram query

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:Bins#1 hash: bc89dd1fe827205c -->

```csharp
// The slider is captured with @ref. ArcGIS copies histogramResult.bins from the histogram() result;
// GeoBlazor takes the Bin list from the same kind of call.
IReadOnlyList<Bin> bins = histogramResult.Bins;
slider.Bins = bins;
```

## Data lines at percentiles

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:DataLines#1 hash: dd09b1964c393fc5 -->

```csharp
var slider = new HistogramRangeSliderWidget
{
    DataLines = new List<HistogramDataLine>
    {
        new(Value: 30, Label: "25 pctl"),
        new(Value: 45, Label: "50 pctl"),
        new(Value: 65, Label: "75 pctl"),
        new(Value: 89, Label: "99 pctl")
    }
};
```

## Filter the layer view with a where clause

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:RangeType#1 hash: e76d832ceed937cc -->

```csharp
// The slider is captured with @ref. ArcGIS: slider.rangeType = "between", then the slider builds the
// filter's where clause.
FeatureLayerView layerView = (FeatureLayerView)await view.WhenLayerView(layer);

slider.RangeType = RangeType.Between;

string? where = await slider.GenerateWhereClause("POPULATION");
await layerView.SetFilter(new LayerFeatureFilter(Where: where));
```

## Format the thumb labels as dates

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramRangeSliderWidget#property:LabelFormatFunction#2 hash: 23c5fe31e3a9a896 -->

```csharp
// The slider is captured with @ref. The value arrives as a number, so a date slider converts it
// before formatting.
slider.OnLabelFormatFunction = (value, type, index) => Task.FromResult(
    DateTimeOffset.FromUnixTimeMilliseconds((long)value).ToString("d", CultureInfo.CurrentCulture));
```
