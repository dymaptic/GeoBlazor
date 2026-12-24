## Time extent for a month

<!-- key: dymaptic.GeoBlazor.Components.TimeExtent#class:TimeExtent#1 hash: a2adfa2491673545 -->

```csharp
// Represents the data for the month of Jan, 1970. JavaScript Date becomes System.DateTime,
// and DateTimeKind.Utc is the equivalent of Date.UTC.
var timeExtent = new TimeExtent(
    start: new DateTime(1970, 1, 1, 6, 30, 0, DateTimeKind.Utc),
    end: new DateTime(1970, 1, 31, 6, 30, 0, DateTimeKind.Utc));
```

## Expand a time extent to a decade

<!-- key: dymaptic.GeoBlazor.Components.TimeExtent#parameter:ExpandTo.TimeZone#1 hash: dd9811a93f1edd10 -->

```csharp
// ArcGIS: extent.expandTo("decades"). GeoBlazor takes the TimeUnit enum and awaits the call.
var extent = new TimeExtent(
    start: new DateTime(2012, 4, 5),
    end: new DateTime(2019, 1, 4));

TimeExtent? decade = await extent.ExpandTo(TimeUnit.Decades);
// decade is 1/1/2010 to 1/1/2020
```

## Expand a time extent to the nearest month

<!-- key: dymaptic.GeoBlazor.Components.TimeExtent#parameter:ExpandTo.TimeZone#2 hash: 0062876744902ca0 -->

```csharp
var extent = new TimeExtent(
    start: new DateTime(2012, 4, 5),
    end: new DateTime(2019, 1, 4));

TimeExtent? expandToMonth = await extent.ExpandTo(TimeUnit.Months);
// expandToMonth is 4/1/2012 to 2/1/2019
```

## Intersect two time extents

<!-- key: dymaptic.GeoBlazor.Components.TimeExtent#parameter:Intersection.TimeExtent#1 hash: db813a8cb0a2094b -->

```csharp
// ArcGIS: view.timeExtent.intersection(layerView.effect.filter.timeExtent). GeoBlazor keeps the map's time
// extent on the map and the layer filter on a LayerFeatureFilter, and awaits the intersection.
TimeExtent? mapExtent = map.TimeExtent;
TimeExtent? filterExtent = layerFilter.TimeExtent;

if (mapExtent is not null && filterExtent is not null)
{
    TimeExtent? intersection = await mapExtent.Intersection(filterExtent);

    if (intersection is not null)
    {
        Console.WriteLine($"time intersection {intersection.Start} to {intersection.End}");
        var query = new Query { TimeExtent = intersection };
        FeatureSet? results = await featureLayer.QueryFeatures(query);
        Console.WriteLine($"{results?.Features.Count ?? 0} are returned for intersecting timeExtent");
    }
}
```

## Union two time extents

<!-- key: dymaptic.GeoBlazor.Components.TimeExtent#parameter:Union.TimeExtent#1 hash: cb686c7b2c030c64 -->

```csharp
// One extent runs from 1990 to 2000, the second from 2010 to 2020.
var decade1 = new TimeExtent(start: new DateTime(1990, 1, 1), end: new DateTime(2000, 1, 1));
var decade2 = new TimeExtent(start: new DateTime(2010, 1, 1), end: new DateTime(2020, 1, 1));

TimeExtent? union = await decade1.Union(decade2);

Console.WriteLine($"The unioned extent starts from year {union?.Start?.Year} to {union?.End?.Year}");
// output: "The unioned extent starts from year 1990 to 2020"
```
