## Column chart in a popup media element

<!-- key: dymaptic.GeoBlazor.Components.ColumnChartMediaInfo#class:ColumnChartMediaInfo#1 hash: 1d769acf2cca0755 -->

```csharp
// ArcGIS autocasts each color array to a Color; MapColor takes the same channel values.
var columnChartValue = new ChartMediaInfoValue
{
    Colors = [new MapColor(220, 123, 4, 1), new MapColor(229, 80, 53, 1)],
    Fields = ["B12001_calc_pctMarriedE", "B12001_calc_numMarriedE"],
    TooltipField = "B12001_calc_numMarriedE"
};

// The chart is one media type; the popup's media element is the list that holds it.
var columnChart = new ColumnChartMediaInfo
{
    Title = "<b>Count by type</b>",
    Caption = "Per block",
    Value = columnChartValue
};

var mediaElement = new MediaContent { MediaInfos = [columnChart] };
```
