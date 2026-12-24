## Pie chart media info in popup content

<!-- key: dymaptic.GeoBlazor.Components.PieChartMediaInfo#class:PieChartMediaInfo#1 hash: f86d12dfd5a36737 -->

```csharp
// ArcGIS autocasts the value object; GeoBlazor takes the same fields on ChartMediaInfoValue.
var pieChartValue = new ChartMediaInfoValue(
    colors: [new MapColor(220, 123, 4, 1), new MapColor(229, 80, 53, 1)],
    fields: ["array of strings indicating fields"],
    normalizeField: null,
    tooltipField: "field name");

var pieChart = new PieChartMediaInfo(
    title: "<b>Count by type</b>",
    caption: "Per block",
    value: pieChartValue);

var mediaContent = new MediaContent(mediaInfos: [pieChart]);
```
