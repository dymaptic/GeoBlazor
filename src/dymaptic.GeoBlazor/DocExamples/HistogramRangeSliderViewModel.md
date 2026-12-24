## Filter a layer view with the slider's where clause

<!-- key: dymaptic.GeoBlazor.Components.HistogramRangeSliderViewModel#parameter:GenerateWhereClause.Field#1 hash: 67244014852ae931 -->

```csharp
// Between shades the bins between the two handles and produces a bounded where clause.
var sliderViewModel = new HistogramRangeSliderViewModel(rangeType: RangeType.Between);

// ArcGIS: layerView.filter = { where: slider.viewModel.generateWhereClause("POPULATION") }.
// A slider from 1,000 to 10,000 yields "POPULATION >= 1000 AND POPULATION <= 10000".
string? where = await sliderViewModel.GenerateWhereClause("POPULATION");

await _layerView.SetFilter(new LayerFeatureFilter(Where: where));
```

## Set the slider average from summary statistics

<!-- key: dymaptic.GeoBlazor.Components.HistogramRangeSliderViewModel#property:Average#1 hash: 232e140ed7f087f6 -->

```csharp
// ArcGIS: histogramSliderVM.average = response.statistics.avg, from the smart-mapping
// statistics module. GeoBlazor leaves that call to your own code and takes the number.
async Task ShowAverageAsync(SummaryStatisticsResult statistics)
{
    await sliderViewModel.SetAverage(statistics.Avg);
    double? average = sliderViewModel.Average;
}
```

## Set the slider bins from a histogram result

<!-- key: dymaptic.GeoBlazor.Components.HistogramRangeSliderViewModel#property:Bins#1 hash: c9d1bee42909177d -->

```csharp
// ArcGIS: histogramVM.bins = histogramResult.bins, from the smart-mapping statistics module.
// GeoBlazor leaves that call to your own code and takes the bins.
async Task ShowBinsAsync(HistogramResult histogramResult)
{
    await sliderViewModel.SetBins(histogramResult.Bins);
    IReadOnlyList<Bin>? bins = sliderViewModel.Bins;
}
```

## Build the histogram bins by hand

<!-- key: dymaptic.GeoBlazor.Components.HistogramRangeSliderViewModel#property:Bins#2 hash: bf1bd8c0cd3b34e0 -->

```csharp
// ArcGIS: histogramVM.bins = [{ minValue, maxValue, count }, …].
// GeoBlazor takes the same list of Bin records.
await sliderViewModel.SetBins(
[
    new Bin(minValue: 0, maxValue: 10, count: 4),
    new Bin(minValue: 10.1, maxValue: 20, count: 14),
    new Bin(minValue: 20.1, maxValue: 30, count: 9),
    new Bin(minValue: 30.1, maxValue: 40, count: 34),
    new Bin(minValue: 40.1, maxValue: 50, count: 351),
    new Bin(minValue: 50.1, maxValue: 60, count: 100),
    new Bin(minValue: 60.1, maxValue: 70, count: 1)
]);
```

## Set the slider standard deviation

<!-- key: dymaptic.GeoBlazor.Components.HistogramRangeSliderViewModel#property:StandardDeviation#1 hash: f14e3a20b832dc2f -->

```csharp
// ArcGIS: slider.viewModel.standardDeviation = stats.stddev, from the smart-mapping
// statistics module. GeoBlazor takes the number from your own statistics call.
async Task ShowStandardDeviationAsync(SummaryStatisticsResult stats)
{
    await sliderViewModel.SetStandardDeviation(stats.Stddev);
    double? standardDeviation = sliderViewModel.StandardDeviation;
}
```

## Set the slider range type

<!-- key: dymaptic.GeoBlazor.Components.HistogramRangeSliderViewModel#property:RangeType#1 hash: 2a55f134327722dd -->

```csharp
// ArcGIS: slider.viewModel.rangeType = "between".
await sliderViewModel.SetRangeType(RangeType.Between);

// The range type decides the shape of the where clause the slider generates.
string? where = await sliderViewModel.GenerateWhereClause("POPULATION");
await _layerView.SetFilter(new LayerFeatureFilter(Where: where));
```
