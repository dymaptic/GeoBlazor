## Draw larger population on top

<!-- key: dymaptic.GeoBlazor.Model.OrderByInfo#class:OrderByInfo#1 hash: 60033c23f9cb00c5 -->

```csharp
// ArcGIS: layer.orderBy = [new OrderByInfo({ field: "POPULATION", order: "descending" })].
// GeoBlazor sets the list through SetOrderBy, and SortOrder replaces the "descending" string.
OrderByInfo orderBy = new() { Field = "POPULATION", Order = SortOrder.Descending };

await featureLayer.SetOrderBy([orderBy]);
```
