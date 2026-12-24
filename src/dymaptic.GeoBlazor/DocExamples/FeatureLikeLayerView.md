## Create a query and query the layer view

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#method:CreateQuery#1 hash: d4830e4f4ab873ee -->

```csharp
// ArcGIS: layerView.createQuery() then layerView.queryFeatures(query). GeoBlazor awaits both.
var layerView = (FeatureLikeLayerView)csvLayer.LayerView!;

Query? query = await layerView.CreateQuery();
query!.Where = "magnitude > 4";

FeatureSet? results = await layerView.QueryFeatures(query);
```

## Named highlight options

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:Highlight.Options#1 hash: 107fc34fccc7de03 -->

```csharp
// ArcGIS pushes into view.highlights and names the entry in layerView.highlight();
// GeoBlazor adds the options to the view and passes the same name to Highlight.
await view.AddToHighlights(new HighlightOptions
{
    Name = "oaks",
    Color = new MapColor("forestgreen"),
    HaloOpacity = 0.8,
    FillOpacity = 0.3
});

Query? query = await treesLayerView.CreateQuery();
query!.Where = "type = 'Quercus'";
FeatureSet? result = await treesLayerView.QueryFeatures(query);

// Keep the returned handle to clear this highlight before the next one:
// await highlight.Remove();
ResourceHandle? highlight = await treesLayerView.Highlight(result!.Features!, "oaks");
```

## Query the cluster aggregates

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryAggregates.Options#1 hash: ec4ce7ca74dfead6 -->

```csharp
// ArcGIS turns clustering on with featureReduction: { type: "cluster" }; GeoBlazor renders
// <FeatureReductionCluster /> as a child of the layer.
// Each returned feature is one cluster in the view.
FeatureSet? clusters = await layerView.QueryAggregates();
```

## Query the extent and go to it

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryExtent.Options#1 hash: 790b3b2b250df400 -->

```csharp
// ArcGIS: layerView.queryExtent() then view.goTo(results.extent). GeoBlazor awaits the same calls.
ExtentQueryResult? result = await layerView.QueryExtent();

await view.GoTo(result?.Extent);
```

## Expand the queried extent before going to it

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryExtent.Options#2 hash: e8a873a9785e5556 -->

```csharp
// ArcGIS pads the extent by view.resolution so a point feature is not left off screen.
// GeoBlazor's MapView exposes no Resolution, so the expansion factor is set explicitly.
ExtentQueryResult? result = await layerView.QueryExtent();
Extent? extent = result?.Extent;

if (extent is not null)
{
    extent = await extent.Expand(2);
    await view.GoTo(extent);
}
```

## Count the features near a click

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryFeatureCount.Options#1 hash: 4623f7f528ffa12a -->

```csharp
// ArcGIS: view.on("click", …) with query.geometry = event.mapPoint.
// In GeoBlazor the handler is the MapView OnViewClick callback.
async Task OnMapClick(ClickEvent clickEvent)
{
    var layerView = (FeatureLikeLayerView)layer.LayerView!;

    var query = new Query
    {
        Geometry = clickEvent.MapPoint,
        SpatialRelationship = RestSpatialRelationship.Intersects
    };

    int? count = await layerView.QueryFeatureCount(query);
    Console.WriteLine($"{count} client-side graphics satisfy the query");
}
```

## Count every feature in the layer view

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryFeatureCount.Options#2 hash: 4bd0ae066e45f07b -->

```csharp
// A query is optional: with none, the call counts every client-side graphic in the layer view.
int? count = await layerView.QueryFeatureCount();
```

## Query the features inside an extent

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryFeatures.Options#1 hash: be2d5d7a8c75f7ba -->

```csharp
var query = new Query
{
    Geometry = new Extent(xmax: -9176791, xmin: -9177811, ymax: 4247784, ymin: 4247000,
        spatialReference: new SpatialReference(102100)),
    SpatialRelationship = RestSpatialRelationship.Intersects
};

FeatureSet? results = await layerView.QueryFeatures(query);
```

## Query every feature in the layer view

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryFeatures.Options#2 hash: 25da9cad25cced81 -->

```csharp
// No query returns every client-side graphic the layer view holds.
FeatureSet? results = await layerView.QueryFeatures();
```

## Query the object ids near a click

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryObjectIds.Options#1 hash: 74f7e0037ccd32ae -->

```csharp
// The query is built the same way as for QueryFeatures, but only the ids come back.
async Task OnMapClick(ClickEvent clickEvent)
{
    var query = new Query
    {
        Geometry = clickEvent.MapPoint,
        SpatialRelationship = RestSpatialRelationship.Intersects
    };

    ObjectId[]? ids = await layerView.QueryObjectIds(query);
    Console.WriteLine(string.Join(", ", ids ?? []));
}
```

## Query the available fields

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#property:AvailableFields#1 hash: e3cab04d8c9ba8ae -->

```csharp
// availableFields is complete only after the layer view finishes updating,
// so read it from the layer view instead of listing the fields by hand.
IReadOnlyList<string>? availableFields = await layerView.GetAvailableFields();

var query = new Query
{
    OutFields = availableFields,
    Where = "DEW_POINT > 10"
};

FeatureSet? results = await layerView.QueryFeatures(query);
```

## Gray out the features outside a buffer

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#property:FeatureEffect#1 hash: 1620b7c9fd579086 -->

```csharp
// ArcGIS assigns layerView.featureEffect; GeoBlazor sets it with SetFeatureEffect.
await layerView.SetFeatureEffect(new FeatureEffect(
    filter: new LayerFeatureFilter(
        Geometry: filterGeometry,
        SpatialRelationship: RestSpatialRelationship.Intersects,
        Distance: 3,
        Units: QueryUnits.Miles),
    excludedEffect: "grayscale(100%) opacity(30%)"));
```

## Keep the filtered features and blur the rest

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#property:FeatureEffect#2 hash: 7f329ba8a5bb2459 -->

```csharp
await layerView.SetFeatureEffect(new FeatureEffect(
    filter: new LayerFeatureFilter(Where: "BoroughEdge='true'"),
    includedEffect: "drop-shadow(3px, 3px, 3px, black)",
    excludedEffect: "blur(1px) brightness(65%)"));
```

## Filter the features the layer view draws

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#property:Filter#1 hash: 7c57b9c5c8ea9dc8 -->

```csharp
// ArcGIS assigns layerView.filter; GeoBlazor sets it with SetFilter.
await layerView.SetFilter(new LayerFeatureFilter(
    Where: "percentile >= 30",
    Geometry: filterPolygon,
    SpatialRelationship: RestSpatialRelationship.Contains,
    Distance: 10,
    Units: QueryUnits.Miles));
```

## Choose the layer view or the layer by HasAllFeatures

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#property:HasAllFeatures#1 hash: aaf0ecb16afa3bf3 -->

```csharp
// When hasAllFeatures is true every feature is already on the client,
// so the layer view answers the statistics query faster than the layer does.
bool? hasAllFeatures = await layerView.GetHasAllFeatures();

var query = new Query
{
    OutStatistics =
    [
        new StatisticDefinition("pm25", "avg_pm25", StatisticDefinitionStatisticType.Avg),
        new StatisticDefinition("pm25", "min_pm25", StatisticDefinitionStatisticType.Min),
        new StatisticDefinition("pm25", "max_pm25", StatisticDefinitionStatisticType.Max)
    ]
};

FeatureSet? results = hasAllFeatures is true
    ? await layerView.QueryFeatures(query)
    : await airQualityLayer.QueryFeatures(query);
```

## Query every object id in the layer view

<!-- key: dymaptic.GeoBlazor.Components.FeatureLikeLayerView#parameter:QueryObjectIds.Options#2 hash: 477f8f1911859303 -->

```csharp
// ArcGIS: layerView.queryObjectIds() with no query. GeoBlazor returns the ids of every graphic.
ObjectId[]? ids = await layerView.QueryObjectIds();
```
