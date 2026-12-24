## Layer options on popup content

<!-- key: dymaptic.GeoBlazor.Components.LayerOptions#class:LayerOptions#1 hash: 0211fa72f8ba9a26 -->

```csharp
// ArcGIS sets layerOptions inside popup content to control how raster records show.
// GeoBlazor models the record, but FieldsContent does not expose a LayerOptions property yet.
var layerOptions = new LayerOptions(showNoDataRecords: true);

await layerOptions.SetShowNoDataRecords(true);
```
