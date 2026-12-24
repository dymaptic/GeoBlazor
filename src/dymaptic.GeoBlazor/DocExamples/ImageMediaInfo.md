## Image media info in popup content

<!-- key: dymaptic.GeoBlazor.Components.ImageMediaInfo#class:ImageMediaInfo#1 hash: caa3c57351aa5a33 -->

```csharp
// ArcGIS autocasts the nested objects; GeoBlazor builds the same three levels by hand.
var imageMediaInfoValue = new ImageMediaInfoValue(sourceURL: "insert URL");

var imageMediaInfo = new ImageMediaInfo(
    title: "<b>Mexican Fan Palm</b>",
    caption: "tree species",
    value: imageMediaInfoValue);

var mediaContent = new MediaContent(mediaInfos: [imageMediaInfo]);
```
