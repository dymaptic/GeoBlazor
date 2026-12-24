## Query with grouped categories

<!-- key: dymaptic.GeoBlazor.Model.PortalQueryParams#property:Categories#1 hash: d216aa5aebd2309f -->

```csharp
// ArcGIS: params.categories = [["Basemaps", "Imagery"], ["People", "Environment"]].
// GeoBlazor: the same nested arrays. Groups are ANDed and the entries inside a group are ORed, so this query
// reads (Basemaps || Imagery) && (People || Environment).
PortalQueryParams queryParams = new()
{
    Num = 10,
    Categories = [["Basemaps", "Imagery"], ["People", "Environment"]]
};

PortalQueryResult? result = await portal.QueryItems(queryParams);
```
