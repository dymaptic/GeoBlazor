## Multipatch option

<!-- key: dymaptic.GeoBlazor.Enums.QueryMultipatchOption#class:QueryMultipatchOption#1 hash: fe55b6c6c4aad473 -->

```csharp
// The ArcGIS "xyFootprint" string is the XyFootprint value of the enum.
var queryObject = new Query(
    MultipatchOption: QueryMultipatchOption.XyFootprint,
    ObjectIds: [new ObjectId(22)],
    OutFields: ["*"],
    ReturnGeometry: true);

// ArcGIS calls executeQueryJSON(url, query). GeoBlazor asks the layer for the same feature set.
FeatureLayer layer = new("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Notes/FeatureServer/0");

FeatureSet? results = await layer.QueryFeatures(queryObject);
```
