## Top N features per group

<!-- key: dymaptic.GeoBlazor.Model.TopFilter#property:OrderByFields#1 hash: 098a5a461e1f7380 -->

```csharp
// ArcGIS: new TopFeaturesQuery({ outFields, topFilter }). GeoBlazor takes the same properties, and a
// FeatureLayer answers with QueryTopFeatures.
TopFeaturesQuery query = new()
{
    OutFields = ["State, Pop_total, County"],
    TopFilter = new TopFilter
    {
        TopCount = 3,
        GroupByFields = ["State"],
        OrderByFields = ["Pop_total DESC"]
    }
};

FeatureSet? topCounties = await featureLayer.QueryTopFeatures(query);
```

## Top N features per group, from a layer

<!-- key: dymaptic.GeoBlazor.Model.TopFilter#class:TopFilter#1 hash: 6a44640587800759 -->

```csharp
// ArcGIS: featureLayer.queryTopFeatures(query).then(…). GeoBlazor awaits the same call.
TopFeaturesQuery query = new()
{
    OutFields = ["State, Pop_total, County"],
    TopFilter = new TopFilter
    {
        TopCount = 3,
        GroupByFields = ["State"],
        OrderByFields = ["Pop_total DESC"]
    }
};

// The result holds the three most populous counties in each state, plus the three requested fields.
FeatureSet? results = await featureLayer.QueryTopFeatures(query);
```
