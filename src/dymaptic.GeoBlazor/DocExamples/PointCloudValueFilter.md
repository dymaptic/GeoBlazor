## Value filter

<!-- key: dymaptic.GeoBlazor.Model.PointCloudValueFilter#class:PointCloudValueFilter#1 hash: 7ade67d668cd6234 -->

```csharp
// ArcGIS: filters: [{ type: "value", field: "CLASS_CODE", mode: "include", values: [5] }].
// GeoBlazor: PointCloudValueFilter is that filter, and PointCloudLayer takes it in Filters.
var layer = new PointCloudLayer(
    url: "https://tiles.arcgis.com/tiles/z2tnIkrLQ2BRzr6P/arcgis/rest/services/SONOMA_AREA1_LiDAR_RGB/SceneServer",
    filters:
    [
        // Values holds category codes; 5 is high vegetation.
        new PointCloudValueFilter("CLASS_CODE", PointCloudValueFilterMode.Include, [5])
    ]);
```
