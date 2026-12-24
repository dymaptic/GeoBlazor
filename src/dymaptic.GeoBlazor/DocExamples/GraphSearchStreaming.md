## Streaming search parameters

<!-- key: dymaptic.GeoBlazor.Model.GraphSearchStreaming#class:GraphSearchStreaming#1 hash: f6e8fce45c200bca -->

```csharp
// ArcGIS: an autocast object passed to executeSearchStreaming. GeoBlazor: the same values on a
// GraphSearchStreaming record; the streaming execute call itself has no counterpart.
var search = new GraphSearchStreaming(
    SearchQuery: "solar",
    TypeCategoryFilter: ValidTypeCategoryFilter.Both,
    NamedTypesFilter: ["Company", "Supplier", "Part"],
    IdsFilter:
    [
        "{G4E8G2S8D-2GS5-98S4-3S5D-S1DE7G45DS48}",
        "{FNWI1G5W-1A5W-3A5W-8412-A1W5F4W8F7AS}",
        "{9D2D6AFD-41F1-49A4-8412-CACCC9906E88}"
    ],
    Start: 1,
    Num: 200,
    ReturnSearchContext: false);
```
