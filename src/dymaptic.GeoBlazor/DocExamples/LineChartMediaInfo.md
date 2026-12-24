## Line chart media info in popup content

<!-- key: dymaptic.GeoBlazor.Components.LineChartMediaInfo#class:LineChartMediaInfo#1 hash: 2f8b7a74335b3e6b -->

```csharp
// ArcGIS autocasts the value object; GeoBlazor takes the same fields on ChartMediaInfoValue.
var lineChartValue = new ChartMediaInfoValue(
    colors: [new MapColor(220, 123, 4, 1)],
    fields: ["array of strings indicating fields"],
    normalizeField: null,
    tooltipField: "field name");

var lineChart = new LineChartMediaInfo(
    title: "<b>Count by type</b>",
    caption: "Per block",
    value: lineChartValue);

var mediaContent = new MediaContent(mediaInfos: [lineChart]);
```
