## Classed color stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:ColorStops#2 hash: 0634fbddf7d76f96 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// ArcGIS autocasts the array of stops. GeoBlazor takes the same stops as typed records.
histogram.ColorStops = new List<HistogramClassedColorStop>
{
    new(MinValue: 0, MaxValue: 50, Color: "#ff0000"),
    new(MinValue: 50, MaxValue: 100, Color: "#00ff00")
};
```

## Data lines at percentiles

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:DataLines#1 hash: 07b2f498e9c6039f -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
histogram.DataLines = new List<HistogramDataLine>
{
    new(Value: 30, Label: "25 pctl"),
    new(Value: 45, Label: "50 pctl"),
    new(Value: 65, Label: "75 pctl"),
    new(Value: 89, Label: "99 pctl")
};
```

## Minimum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Min#1 hash: 143f7f8fbeee17ec -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
histogram.Min = 0;
```

## Continuous color stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:ColorStops#1 hash: 1883a826890b69c6 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// Continuous stops interpolate between the surrounding colors instead of switching at a bound.
histogram.ColorStops = new List<HistogramContinuousColorStop>
{
    new(Value: 0, Color: "#ff0000"),
    new(Value: 50, Color: "#ffff00"),
    new(Value: 100, Color: "#00ff00")
};
```

## Maximum from a statistics query

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Max#2 hash: 1c23ab437d8328b4 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// ArcGIS copies response.statistics.max from a smart mapping call. In GeoBlazor the statistic comes
// from your own query, so the number is assigned directly.
double max = 100.0; // the maximum your statistics query returned
histogram.Max = max;
```

## Bins

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Bins#2 hash: 555869181e845fc9 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
histogram.Bins = new List<Bin>
{
    new(minValue: 0, maxValue: 10, count: 4),
    new(minValue: 10.1, maxValue: 20, count: 14),
    new(minValue: 20.1, maxValue: 30, count: 9),
    new(minValue: 30.1, maxValue: 40, count: 34),
    new(minValue: 40.1, maxValue: 50, count: 351),
    new(minValue: 50.1, maxValue: 60, count: 100),
    new(minValue: 60.1, maxValue: 70, count: 1)
};
```

## Average from a statistics query

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Average#1 hash: 5f0c0d8a88ac3990 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// ArcGIS copies response.statistics.avg from a smart mapping call. GeoBlazor takes the number your
// own statistics query returned.
double average = 34.5;
histogram.Average = average;
```

## Minimum from a statistics query

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Min#2 hash: 6e8f677fe3dfa136 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// ArcGIS copies response.statistics.min from a smart mapping call. GeoBlazor takes the number your
// own statistics query returned.
double min = 0.0;
histogram.Min = min;
```

## Data lines at standard deviations

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:DataLines#2 hash: 8803efd73059b4ea -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// ArcGIS maps smartMappingUtils.getDeviationValues onto data lines. The same loop builds them here.
double standardDeviation = 12.5;
double average = 34.5;
int deviationCount = 2;

histogram.DataLines = Enumerable.Range(1, deviationCount)
    .SelectMany(deviation => new[]
    {
        new HistogramDataLine(Value: average - deviation * standardDeviation),
        new HistogramDataLine(Value: average + deviation * standardDeviation)
    })
    .ToList();
```

## Standard deviation

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:StandardDeviation#1 hash: 8ef6f2cd55c01e3a -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// ArcGIS copies response.statistics.stddev from a smart mapping call. GeoBlazor takes the number
// your own statistics query returned.
double standardDeviation = 12.5;
histogram.StandardDeviation = standardDeviation;
```

## Maximum

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Max#1 hash: a339d1754b40165b -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
histogram.Max = 100;
```

## Average

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Average#2 hash: c8de3b38f951f441 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
histogram.Average = 34.5;
```

## Vertical layout

<!-- key: dymaptic.GeoBlazor.Components.Widgets.HistogramWidget#property:Layout#1 hash: e5897f039d580a35 -->

```csharp
// histogram is the HistogramWidget captured with @ref in the page.
// ArcGIS sets layout: "vertical". GeoBlazor uses the WidgetLayout enum.
histogram.Layout = WidgetLayout.Vertical;
```
