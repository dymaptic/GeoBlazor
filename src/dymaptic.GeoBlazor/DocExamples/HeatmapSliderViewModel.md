## Heatmap slider color stops

<!-- key: dymaptic.GeoBlazor.Components.HeatmapSliderViewModel#property:Stops#1 hash: 46c7a33fa3ce1361 -->

```csharp
// ArcGIS: slider.viewModel.stops = [{ color, ratio }, …].
// GeoBlazor takes the same list of HeatmapColorStop records.
HeatmapColorStop[] stops =
[
    new(new MapColor("rgba(63, 40, 102, 0)"), 0),
    new(new MapColor("#472b77"), 0.083),
    new(new MapColor("#4e2d87"), 0.166),
    new(new MapColor("#563098"), 0.249),
    new(new MapColor("#5d32a8"), 0.332),
    new(new MapColor("#6735be"), 0.415),
    new(new MapColor("#7139d4"), 0.498),
    new(new MapColor("#7b3ce9"), 0.581),
    new(new MapColor("#853fff"), 0.664),
    new(new MapColor("#a46fbf"), 0.747),
    new(new MapColor("#c29f80"), 0.83),
    new(new MapColor("#e0cf40"), 0.913),
    new(new MapColor("#ffff00"), 1)
];

var sliderViewModel = new HeatmapSliderViewModel(stops: stops);
await sliderViewModel.SetStops(stops);
```

## Heatmap slider values

<!-- key: dymaptic.GeoBlazor.Components.HeatmapSliderViewModel#property:Values#1 hash: 91cf4371903dcad2 -->

```csharp
// ArcGIS: new SliderVM({ min: 20, max: 100, values: [50.4331] }).
// GeoBlazor keeps the range on the slider widget and the values on its view model.
var sliderViewModel = new HeatmapSliderViewModel
{
    // The thumb keeps its full precision; only the label rounds.
    Values = [50.4331]
};

IReadOnlyList<double>? values = sliderViewModel.Values;
```
