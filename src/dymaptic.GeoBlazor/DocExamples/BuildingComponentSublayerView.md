## Query every component sublayer

<!-- key: dymaptic.GeoBlazor.Components.BuildingComponentSublayerView#class:BuildingComponentSublayerView#1 hash: 6e033670cf12df0e -->

```csharp
// ArcGIS: view.whenLayerView(buildingSceneLayer).then(bslv => bslv.sublayerViews.forEach(…)).
// GeoBlazor hands the BuildingSceneLayerView to the layer's OnLayerViewCreate handler.
var query = new Query { Where = "FamilyType = 'Landscape'" };

IReadOnlyList<BuildingComponentSublayerView>? sublayerViews = await buildingSceneLayerView.GetSublayerViews();

foreach (BuildingComponentSublayerView sublayerView in sublayerViews ?? [])
{
    FeatureSet? result = await sublayerView.QueryFeatures(query);

    foreach (Graphic feature in result?.Features ?? [])
    {
        Console.WriteLine(feature);
    }
}
```

## Query and highlight one sublayer

<!-- key: dymaptic.GeoBlazor.Components.BuildingComponentSublayerView#class:BuildingComponentSublayerView#2 hash: 47339a1da8fa7993 -->

```csharp
// ArcGIS: bslv.sublayerViews.find(view => view.sublayer.id === 1). GeoBlazor's sublayer views carry no
// numeric id, so pick the view by its position or by the sublayer it belongs to.
BuildingComponentSublayerView sublayerView = sublayerViews[0];

Query? query = await sublayerView.CreateQuery();
query.SpatialRelationship = RestSpatialRelationship.Contains;
query.Geometry = polygon;

ObjectId[]? objectIds = await sublayerView.QueryObjectIds(query);

// ArcGIS: sublayerView.highlight(objectIds). GeoBlazor's Highlight takes graphics, so query the
// features the ids belong to.
FeatureSet? matches = await sublayerView.QueryFeatures(query);
await sublayerView.Highlight(matches?.Features ?? []);
```
