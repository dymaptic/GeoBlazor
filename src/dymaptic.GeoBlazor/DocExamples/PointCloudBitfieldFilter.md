## Filter by set bits

<!-- key: dymaptic.GeoBlazor.Model.PointCloudBitfieldFilter#class:PointCloudBitfieldFilter#1 hash: 754366a9e56c5555 -->

```csharp
// ArcGIS: { type: "bitfield", field: "FLAGS", requiredSetBits: [6] }. GeoBlazor: the bitfield arm as its own
// record, added to the layer's filters.
PointCloudBitfieldFilter bitfieldFilter = new(Field: "FLAGS", RequiredSetBits: [6]);

await pointCloudLayer.AddToFilters(bitfieldFilter);
```
