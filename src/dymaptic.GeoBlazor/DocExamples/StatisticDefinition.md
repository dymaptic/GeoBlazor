## Sum a field in a query

<!-- key: dymaptic.GeoBlazor.Model.StatisticDefinition#class:StatisticDefinition#1 hash: 7712aec0e9aad89e -->

```csharp
// ArcGIS: query.outStatistics = [sumPopulation]. GeoBlazor builds one StatisticDefinition per statistic and
// adds it to the query's OutStatistics.
Query query = new()
{
    OutStatistics =
    [
        new StatisticDefinition
        {
            OnStatisticField = "POP_2015",
            OutStatisticFieldName = "Pop_2015_sum",
            StatisticType = StatisticDefinitionStatisticType.Sum
        }
    ]
};

FeatureSet? response = await featureLayer.QueryFeatures(query);

// The statistics come back as attributes on the single returned feature.
Graphic? feature = response?.Features?.FirstOrDefault();
Console.WriteLine($"output stats: {feature?.Attributes["Pop_2015_sum"]}");
```

## Percentile, discrete

<!-- key: dymaptic.GeoBlazor.Model.StatisticDefinition#property:StatisticParameters#2 hash: 4f4483c06aff92f2 -->

```csharp
// ArcGIS: statisticParameters: { value, orderBy }. GeoBlazor takes the same pair as PercentileParameters, and
// the percentile statistic type.
Query query = new()
{
    OrderByFields = ["Division, Unit"],
    GroupByFieldsForStatistics = ["Division, Unit"],
    OutStatistics =
    [
        new StatisticDefinition
        {
            StatisticType = StatisticDefinitionStatisticType.PercentileDiscrete,
            StatisticParameters = new PercentileParameters(0.67, PercentileParametersOrderBy.DESC),
            OnStatisticField = "response_time",
            OutStatisticFieldName = "response_time_percentile"
        }
    ]
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Percentile, continuous

<!-- key: dymaptic.GeoBlazor.Model.StatisticDefinition#property:StatisticParameters#1 hash: 8005c20f4727a3d1 -->

```csharp
// ArcGIS: percentile-continuous with statisticParameters { value: 0.5, orderBy: "DESC" }. The 0.5 percentile
// in descending order is the median.
Query query = new()
{
    OutStatistics =
    [
        new StatisticDefinition
        {
            StatisticType = StatisticDefinitionStatisticType.PercentileContinuous,
            StatisticParameters = new PercentileParameters(0.5, PercentileParametersOrderBy.DESC),
            OnStatisticField = "response_rate",
            OutStatisticFieldName = "Resp_rate_median"
        }
    ]
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Two statistics, one of them an aggregate extent

<!-- key: dymaptic.GeoBlazor.Model.StatisticDefinition#property:OnStatisticField#3 hash: a880cb919a0028a7 -->

```csharp
// ArcGIS: two statistics in outStatistics, the second one carrying only a statisticType. GeoBlazor takes the
// same pair, and the grouped result also returns an extent around each group.
Query query = new()
{
    GroupByFieldsForStatistics = ["Region"],
    OutStatistics =
    [
        new StatisticDefinition
        {
            OnStatisticField = "POP_2015 - POP_2010",
            OutStatisticFieldName = "avg_pop_change_2015_2010",
            StatisticType = StatisticDefinitionStatisticType.Avg
        },
        new StatisticDefinition { StatisticType = StatisticDefinitionStatisticType.EnvelopeAggregate }
    ]
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## A SQL expression as the field being averaged

<!-- key: dymaptic.GeoBlazor.Model.StatisticDefinition#property:OnStatisticField#2 hash: c0011f3fdcbb65ff -->

```csharp
// ArcGIS: onStatisticField: "POP_2015 - POP_2010". A SQL expression is a valid field for GeoBlazor too.
Query query = new()
{
    OutStatistics =
    [
        new StatisticDefinition
        {
            OnStatisticField = "POP_2015 - POP_2010",
            OutStatisticFieldName = "avg_pop_change_2015_2010",
            StatisticType = StatisticDefinitionStatisticType.Avg
        }
    ]
};

FeatureSet? response = await featureLayer.QueryFeatures(query);
Graphic? feature = response?.Features?.FirstOrDefault();
Console.WriteLine($"Average change: {feature?.Attributes["avg_pop_change_2015_2010"]}");
```

## Statistics definitions in a layer's own query

<!-- key: dymaptic.GeoBlazor.Model.StatisticDefinition#class:StatisticDefinition#2 hash: 2ecbd3a4eb2281ec -->

```csharp
// ArcGIS: layer.createQuery() then query.outStatistics = [definition]. GeoBlazor creates the query on the
// layer, so its fields and out spatial reference come along, and then takes the statistics the same way.
Query? query = await featureLayer.CreateQuery();
query!.OutStatistics =
[
    new StatisticDefinition
    {
        OnStatisticField = "POP_2015 - POP_2010",
        OutStatisticFieldName = "avg_pop_change_2015_2010",
        StatisticType = StatisticDefinitionStatisticType.Avg
    }
];

FeatureSet? response = await featureLayer.QueryFeatures(query);
Console.WriteLine($"Average change: {response?.Features?.FirstOrDefault()?.Attributes["avg_pop_change_2015_2010"]}");
```
