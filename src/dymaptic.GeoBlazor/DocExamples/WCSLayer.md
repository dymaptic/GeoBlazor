## Custom parameters for a mosaic dataset

<!-- key: dymaptic.GeoBlazor.Components.Layers.WCSLayer#property:CustomParameters#1 hash: 2c472bddf5ef8cd3 -->

```csharp
// The numbers are object ids in the image service's catalog table. CustomParameters appends them to
// every request the layer makes.
var layer = new WCSLayer(url: "https://example.com/arcgis/rest/services/MosaicDataset/ImageServer/WCSServer",
    coverageId: "1",
    customParameters: new Dictionary<string, object> { ["images"] = "1,2,3" });
```
