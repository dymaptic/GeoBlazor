## Raster in a dynamic sublayer

<!-- key: dymaptic.GeoBlazor.Components.RasterDataSource#class:RasterDataSource#1 hash: 95c97266d0c18bf9 -->

```csharp
// ArcGIS nests a raster data source inside a MapImageLayer sublayer.
var rasterDataSource = new RasterDataSource(
    workspaceId: "MyDatabaseWorkspaceIDSSR2",
    dataSourceName: "slope.tiff");

await sublayer.SetSource(new DynamicDataLayer(rasterDataSource));
await sublayer.SetOpacity(0.75);
```
