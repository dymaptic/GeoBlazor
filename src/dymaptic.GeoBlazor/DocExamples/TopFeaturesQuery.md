## Top N features in each group

<!-- key: dymaptic.GeoBlazor.Model.TopFeaturesQuery#property:TopFilter#1 hash: a12b1fc7a50ae264 -->

```csharp
// ArcGIS: new TopFeaturesQuery({ topFilter }). GeoBlazor takes the same TopFilter and answers through
// FeatureLayer.QueryTopFeatures.
TopFeaturesQuery query = new()
{
    TopFilter = new TopFilter
    {
        TopCount = 3,
        GroupByFields = ["State"],
        OrderByFields = ["Pop_total DESC"]
    }
};

FeatureSet? topCities = await featureLayer.QueryTopFeatures(query);
```

## Top features near the pointer

<!-- key: dymaptic.GeoBlazor.Model.TopFeaturesQuery#class:TopFeaturesQuery#3 hash: 44407b93db6e8a53 -->

```csharp
// ArcGIS: view.on("pointer-move", …) with view.toMap(event). GeoBlazor's MapView raises OnPointerMove.
async Task OnPointerMove(PointerEvent pointerEvent)
{
    TopFeaturesQuery query = new()
    {
        OutFields = ["Zoning, Floors, Year"],
        TopFilter = new TopFilter
        {
            TopCount = 2,
            GroupByFields = ["Zoning"],
            OrderByFields = ["Floors DESC"]
        },
        Geometry = await mapView.ToMap(new ScreenPoint(pointerEvent.X, pointerEvent.Y)),
        SpatialRelationship = RestSpatialRelationship.Intersects,
        Units = QueryUnits.Miles,
        Distance = 10,
        ReturnGeometry = true
    };

    // The two tallest buildings in each zoning category within ten miles of the pointer.
    FeatureSet? results = await featureLayer.QueryTopFeatures(query);
}
```

## Top N features above a population threshold

<!-- key: dymaptic.GeoBlazor.Model.TopFeaturesQuery#class:TopFeaturesQuery#2 hash: 89e9a32a1910a887 -->

```csharp
// ArcGIS: new TopFeaturesQuery({ where, outFields, topFilter }). GeoBlazor takes the same three.
TopFeaturesQuery query = new()
{
    Where = "Population >= 1000000",
    OutFields = ["Country, Population, Name"],
    TopFilter = new TopFilter
    {
        TopCount = 3,
        GroupByFields = ["Country"],
        OrderByFields = ["Population DESC"]
    }
};

// The three most populous cities in each country, counting only cities over one million people.
FeatureSet? results = await featureLayer.QueryTopFeatures(query);
```

## Top N hurricane tracks in a time extent

<!-- key: dymaptic.GeoBlazor.Model.TopFeaturesQuery#class:TopFeaturesQuery#4 hash: 8a9d6e876ea5cc1c -->

```csharp
// ArcGIS: the query's timeExtent narrows the service to 1992 before the top filter applies.
// GeoBlazor takes a TimeExtent built from DateTime values in place of the JavaScript Date objects.
TopFeaturesQuery query = new()
{
    OutFields = ["STAGE, WINDSPEED, PRESSURE"],
    TopFilter = new TopFilter
    {
        TopCount = 1,
        GroupByFields = ["STAGE"],
        OrderByFields = ["WINDSPEED DESC"]
    },
    TimeExtent = new TimeExtent(new DateTime(1992, 1, 1), new DateTime(1992, 12, 31))
};

// The highest-wind hurricane in each stage, counting only 1992 hurricanes.
FeatureSet? results = await featureLayer.QueryTopFeatures(query);
```

## Top N counties in each state

<!-- key: dymaptic.GeoBlazor.Model.TopFeaturesQuery#class:TopFeaturesQuery#1 hash: a8578e8f34658a92 -->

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

// The three most populous counties in each state, ordered by population.
FeatureSet? results = await featureLayer.QueryTopFeatures(query);
```
