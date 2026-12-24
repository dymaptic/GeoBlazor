## Filter a layer view by object ids

<!-- key: dymaptic.GeoBlazor.Model.LayerFeatureFilter#property:ObjectIds#1 hash: 75a2e55933c96329 -->

```csharp
// ArcGIS: layerView.filter = objectIds.length > 0 ? { objectIds } : { where: "1=0" }.
// GeoBlazor: ObjectIds takes ObjectId records, and the empty-list fallback is written out the same way.
ObjectId[]? objectIds = await layerView.QueryObjectIds(query);

layerView.Filter = objectIds is { Length: > 0 }
    ? new LayerFeatureFilter { ObjectIds = objectIds }
    : new LayerFeatureFilter { Where = "1=0" };
```

## Filter by attribute, geometry and distance

<!-- key: dymaptic.GeoBlazor.Model.LayerFeatureFilter#class:LayerFeatureFilter#1 hash: 2324339c8da25607 -->

```csharp
// ArcGIS: new FeatureFilter({ where, geometry, spatialRelationship, distance, units }). GeoBlazor names the
// same record LayerFeatureFilter.
await layerView.SetFilter(new LayerFeatureFilter
{
    Where = "percentile >= 30",
    Geometry = filterPolygon,
    SpatialRelationship = RestSpatialRelationship.Contains,
    Distance = 10,
    Units = QueryUnits.Miles
});
```

## Query the features the view filter allows

<!-- key: dymaptic.GeoBlazor.Model.LayerFeatureFilter#method:CreateQuery#1 hash: 52e96c8cebdc18ff -->

```csharp
// ArcGIS: layerView.filter.createQuery(), then layerView.queryFeatures(query). GeoBlazor builds the same
// query from the filter and hands it to the layer view.
LayerFeatureFilter? filter = layerView.Filter;
Query? query = await filter!.CreateQuery();

query!.Geometry = await mapView.GetExtent();

FeatureSet? results = await layerView.QueryFeatures(query);

foreach (Graphic feature in results?.Features ?? [])
{
    Console.WriteLine(feature.Attributes["OBJECTID"]);
}
```

## Show only the features a polygon contains

<!-- key: dymaptic.GeoBlazor.Model.LayerFeatureFilter#property:SpatialRelationship#1 hash: e683fb04dc09d366 -->

```csharp
// ArcGIS: new FeatureFilter({ spatialRelationship: "contains", geometry }). GeoBlazor's filter carries the same
// pair, and the layer view applies it to what it draws.
LayerFeatureFilter filter = new()
{
    SpatialRelationship = RestSpatialRelationship.Contains,
    Geometry = statePolygon
};

await featureLayerView.SetFilter(filter);
```
