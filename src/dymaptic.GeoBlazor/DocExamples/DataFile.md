## Data file from a geoprocessing result

<!-- key: dymaptic.GeoBlazor.Model.DataFile#class:DataFile#1 hash: e5580d67d85aa46b -->

```csharp
// ArcGIS: new DataFile(); dataFile.itemID = result.item.itemID.
// GeoBlazor: the same record, with the id on ItemId. GeoBlazor has no Geoprocessor wrapper yet, so the record
// stands alone here; the geoprocessing call that would consume it is the gap.
DataFile dataFile = new() { ItemId = itemId };
```
