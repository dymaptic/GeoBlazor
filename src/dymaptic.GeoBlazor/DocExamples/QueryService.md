## Top count per group

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteForTopCount.RequestOptions#1 hash: 0722296fcd09a4fc -->

```csharp
// The top query runs against every feature in the service, one row per group.
int? count = await queryService.ExecuteForTopCount(url, new TopFeaturesQuery(
    Where: "mag >= 6",
    TopFilter: new TopFilter(TopCount: 1, GroupByFields: ["Region"],
        OrderByFields: ["Sales DESC"])));
```

## Object ids for a where clause

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteForIds.LayerMetadata#1 hash: 5849848f7d48d74c -->

```csharp
const string url = "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3";

long[]? ids = await queryService.ExecuteForIds(url,
    new Query(Where: "SUB_REGION = 'Pacific'"));
```

## Features as JSON

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteQueryJSON.LayerMetadata#1 hash: 70abe0cd54420aba -->

```csharp
FeatureSet? featureSet = await queryService.ExecuteQueryJSON(url, new Query(
    Where: "STATE_NAME = 'Washington'",
    OutSpatialReference: new SpatialReference(4269),
    ReturnGeometry: true,
    OutFields: ["HOUSEHOLDS"]));

IReadOnlyCollection<Graphic>? features = featureSet?.Features;
```

## Count and extent of the top features

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteForTopExtents.RequestOptions#1 hash: a6fd90facca45b98 -->

```csharp
// Three highest magnitude earthquakes in each region.
ExtentQueryResult? result = await queryService.ExecuteForTopExtents(url, new TopFeaturesQuery(
    Where: "mag >= 6",
    TopFilter: new TopFilter(TopCount: 3, GroupByFields: ["region"], OrderByFields: ["mag DESC"])));

int? count = result?.Count;
Extent? extent = result?.Extent;
```

## Count for a where clause

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteForCount.RequestOptions#1 hash: ac862ad145c42627 -->

```csharp
int? count = await queryService.ExecuteForCount(url, new Query(Where: "POP07_SQMI > 100"));
```

## Features as a PBF payload

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteQueryPBF.LayerMetadata#1 hash: b44cb22849bee4e0 -->

```csharp
// PBF is the binary encoding of the same query result.
FeatureSet? featureSet = await queryService.ExecuteQueryPBF(url, new Query(
    Where: "STATE_NAME = 'Washington'",
    OutSpatialReference: new SpatialReference(4269),
    ReturnGeometry: true,
    OutFields: ["HOUSEHOLDS"]));
```

## Related features

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteRelationshipQuery.RequestOptions#1 hash: c1684e711d84717a -->

```csharp
var relationshipQuery = new RelationshipQuery(
    OutFields: ["*"],
    RelationshipId: relationshipId,
    ObjectIds: [11, 22]);

RelatedFeaturesQueryResult? relatedFeatures =
    await queryService.ExecuteRelationshipQuery(url, relationshipQuery);
```

## Top features per group

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteTopFeaturesQuery.RequestOptions#1 hash: dcf28cf40ef45c20 -->

```csharp
// The most visited park in each state.
FeatureSet? featureSet = await queryService.ExecuteTopFeaturesQuery(url,
    new TopFeaturesQuery(
        OutFields: ["State, TOTAL, Park"],
        TopFilter: new TopFilter(TopCount: 1, GroupByFields: ["State"],
            OrderByFields: ["TOTAL DESC"])),
    SpatialReference.Wgs84);
```

## Top object ids per group

<!-- key: dymaptic.GeoBlazor.Components.Logic.QueryService#parameter:ExecuteForTopIds.RequestOptions#1 hash: dd79249170731dd2 -->

```csharp
// The top three earthquakes per region, by magnitude.
long[]? ids = await queryService.ExecuteForTopIds(url, new TopFeaturesQuery(
    Where: "mag >= 6",
    TopFilter: new TopFilter(TopCount: 3, GroupByFields: ["region"], OrderByFields: ["mag DESC"])));
```
