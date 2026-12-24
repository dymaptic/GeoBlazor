## Chart media value from Color instances

<!-- key: dymaptic.GeoBlazor.Components.ChartMediaInfoValue#class:ChartMediaInfoValue#1 hash: 180c689d48363757 -->

```csharp
// ArcGIS builds each color with new Color([r, g, b, a]). GeoBlazor's MapColor takes the same
// channel values as its constructor arguments.
var pieChartValue = new ChartMediaInfoValue
{
    Colors =
    [
        new MapColor(254, 235, 226, 1),
        new MapColor(250, 164, 180, 1),
        new MapColor(248, 116, 165, 1),
        new MapColor(204, 39, 141, 1)
    ],
    Fields =
    [
        "B12001_calc_pctMarriedE",
        "B12001_calc_numMarriedE",
        "B12001_calc_numNeverE",
        "B12001_calc_numDivorcedE"
    ],
    NormalizeField = null
};
```

## Chart media value from named colors

<!-- key: dymaptic.GeoBlazor.Components.ChartMediaInfoValue#class:ChartMediaInfoValue#2 hash: 79bc6878832f0def -->

```csharp
// ArcGIS autocasts each name to a Color. MapColor takes a color name, a hex string or channel
// values, so the same four colors are written as names.
var pieChartValue = new ChartMediaInfoValue
{
    Colors =
    [
        new MapColor("red"),
        new MapColor("yellow"),
        new MapColor("green"),
        new MapColor("blue")
    ],
    Fields =
    [
        "B12001_calc_pctMarriedE",
        "B12001_calc_numMarriedE",
        "B12001_calc_numNeverE",
        "B12001_calc_numDivorcedE"
    ]
};
```
