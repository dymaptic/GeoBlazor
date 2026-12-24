## Custom statistics for one band

<!-- key: dymaptic.GeoBlazor.Components.Renderers.RasterStretchRenderer#property:CustomStatistics#1 hash: 1093b0c30994316b -->

```csharp
// The slider bounds become Min and Max; the band statistics fill in Avg and Stddev.
var renderer = new RasterStretchRenderer { StretchType = RasterStretchType.MinMax };

renderer.CustomStatistics =
[
    new RasterBandStatistics(Max: valueSlider.Values[1], Min: valueSlider.Values![0],
        Avg: bandStat.Avg, Stddev: bandStat.Stddev)
];
```

## Custom statistics per RGB band

<!-- key: dymaptic.GeoBlazor.Components.Renderers.RasterStretchRenderer#property:CustomStatistics#2 hash: a3ff2018b763c582 -->

```csharp
// One statistics entry per band, in the layer's band order.
var renderer = new RasterStretchRenderer { StretchType = RasterStretchType.MinMax };

renderer.CustomStatistics =
[
    new RasterBandStatistics(Max: redSlider.Values[1], Min: redSlider.Values![0],
        Avg: stats[bandIds[0]].Avg, Stddev: stats[bandIds[0]].Stddev),
    new RasterBandStatistics(Max: greenSlider.Values[1], Min: greenSlider.Values![0],
        Avg: stats[bandIds[1]].Avg, Stddev: stats[bandIds[1]].Stddev),
    new RasterBandStatistics(Max: valueSlider.Values[1], Min: valueSlider.Values![0],
        Avg: stats[bandIds[2]].Avg, Stddev: stats[bandIds[2]].Stddev)
];
```
