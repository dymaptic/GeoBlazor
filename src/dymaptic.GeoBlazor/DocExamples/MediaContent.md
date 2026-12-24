## Media content with a chart and an image

<!-- key: dymaptic.GeoBlazor.Components.MediaContent#class:MediaContent#1 hash: 0587f9b2219e927e -->

```csharp
// ArcGIS autocasts the media infos and their values. GeoBlazor builds the same tree, and
// ActiveMediaInfoIndex picks which one shows first.
var mediaContent = new MediaContent(
    mediaInfos:
    [
        new PieChartMediaInfo(
            title: "<b>Count by type</b>",
            value: new ChartMediaInfoValue(
                fields: ["relationships/0/Point_Count_COMMON"],
                normalizeField: null,
                tooltipField: "relationships/0/COMMON")),
        new ImageMediaInfo(
            title: "<b>Mexican Fan Palm</b>",
            caption: "tree species",
            value: new ImageMediaInfoValue(
                sourceURL: "https://www.sunset.com/wp-content/uploads/96006df453533f4c982212b8cc7882f5-800x0-c-default.jpg"))
    ],
    activeMediaInfoIndex: 1);

var popupTemplate = new PopupTemplate(content: mediaContent);
```
