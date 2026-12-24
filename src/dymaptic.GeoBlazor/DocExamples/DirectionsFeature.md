## Read the arrival time of a route

<!-- key: dymaptic.GeoBlazor.Model.DirectionsFeature#class:DirectionsFeature#1 hash: 25ccbc8187f7530a -->

```csharp
// ArcGIS: directions.features[last].attributes["arriveTimeUTC"] for the arrival time.
// GeoBlazor: RouteLayer.Solve returns the route's DirectionLines rather than DirectionsFeature records,
// and a DirectionLine carries distance and duration, not an arrival time.
RouteLayerSolveResult? solveResult = await routeLayer.Solve();

foreach (DirectionLine line in solveResult?.DirectionLines ?? [])
{
    Console.WriteLine($"Drive {line.Distance:N0} meters for {line.Duration:N1} minutes.");
}
```

## Set a popup template on a result feature

<!-- key: dymaptic.GeoBlazor.Model.DirectionsFeature#parameter:PopupTemplate#1 hash: 63ca7a20533ad1bb -->

```csharp
// ArcGIS: idResult.feature.popupTemplate = { title, content: [{ type: "fields", fieldInfos }] }.
// GeoBlazor: the same template on the Graphic, with a FieldsContent element in place of the "fields" object.
Graphic feature = identifyResult.Feature!;

feature.PopupTemplate = new PopupTemplate
{
    Title = "{NAME}",
    Content = new Content[]
    {
        new FieldsContent(
        [
            new FieldInfo { FieldName = "NAME", Label = "Name" },
            new FieldInfo { FieldName = "REGION", Label = "Region" }
        ])
    }
};
```

## Read an aggregated extent from grouped statistics

<!-- key: dymaptic.GeoBlazor.Model.DirectionsFeature#parameter:AggregateGeometries#1 hash: 67c7ddaf819c9369 -->

```csharp
// ArcGIS: an "envelope-aggregate" statistic puts a typed Extent on feature.aggregateGeometries.
// GeoBlazor keeps the aggregate geometry as JSON text on Graphic.AggregateGeometries, so it is parsed here
// rather than read as a Geometry.
Query query = new()
{
    GroupByFieldsForStatistics = ["Region"],
    OutStatistics =
    [
        new StatisticDefinition
        {
            OnStatisticField = "age",
            OutStatisticFieldName = "avgAge",
            StatisticType = StatisticDefinitionStatisticType.Avg
        },
        new StatisticDefinition
        {
            OutStatisticFieldName = "aggregateExtent",
            StatisticType = StatisticDefinitionStatisticType.EnvelopeAggregate
        }
    ]
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
Graphic? midwest = results?.Features?.FirstOrDefault(f => f.Attributes["Region"] as string == "Midwest");

Console.WriteLine(midwest?.AggregateGeometries);
```
