## Return filter on the layer

<!-- key: dymaptic.GeoBlazor.Model.PointCloudReturnFilter#class:PointCloudReturnFilter#1 hash: d2f29d19679c85d2 -->

```csharp
// ArcGIS: { type: "return", field: "RETURNS", includedReturns: [...] }. GeoBlazor: the same record, with the
// returns as the PointCloudStatus enum.
PointCloudReturnFilter returnFilter = new(Field: "RETURNS",
    IncludedReturns: [PointCloudStatus.FirstOfMany, PointCloudStatus.Single]);

await pointCloudLayer.AddToFilters(returnFilter);
```
