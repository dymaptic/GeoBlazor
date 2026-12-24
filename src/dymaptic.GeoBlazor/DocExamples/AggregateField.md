## Aggregate fields for a binning reduction

<!-- key: dymaptic.GeoBlazor.Components.AggregateField#class:AggregateField#1 hash: 68fdd81ac805b672 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WorldCities/FeatureServer/0">
    @* ArcGIS assigns featureReduction.fields = [ … ]. GeoBlazor renders the aggregate fields as children. *@
    <FeatureReductionBinning>
        <AggregateField Name="SUM_population" Alias="Total population"
                        OnStatisticField="population" StatisticType="AggregateStatisticType.Sum" />
        <AggregateField Name="AVG_age" Alias="Average age"
                        OnStatisticField="age" StatisticType="AggregateStatisticType.Avg" />
    </FeatureReductionBinning>
</FeatureLayer>
```

## Name an aggregate field

<!-- key: dymaptic.GeoBlazor.Components.AggregateField#property:Name#1 hash: 547de948b2e5a6fd -->

```csharp
AggregateField aggregateField = new()
{
    OnStatisticField = "population",
    StatisticType = AggregateStatisticType.Sum,
    // Names the aggregate field that displays the sum of the population
    // for all points representing cities in the bin.
    Name = "SUM_population"
};
```

## Aggregate over an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.AggregateField#property:OnStatisticExpression#1 hash: f7153864cb9b1ed0 -->

```csharp
// ArcGIS: aggregateField.onStatisticExpression = new ExpressionInfo({ … }).
// GeoBlazor: the same expression is a LayerExpressionInfo record.
AggregateField aggregateField = new()
{
    OnStatisticExpression = new LayerExpressionInfo
    {
        Title = "Population per square kilometer",
        ReturnType = ExpressionInfoReturnType.Number,
        Expression = "$feature.population / AreaGeodetic($feature, 'square-kilometers')"
    }
};
```

## Aggregate over a field

<!-- key: dymaptic.GeoBlazor.Components.AggregateField#property:OnStatisticField#1 hash: fb12403a102e3057 -->

```csharp
// Creates an aggregate field for the Population field of the layer.
AggregateField aggregateField = new() { OnStatisticField = "Population" };
```

## Statistics type

<!-- key: dymaptic.GeoBlazor.Components.AggregateField#property:StatisticType#1 hash: 355cd63158a9f349 -->

```csharp
// Calculates the sum of the field named in OnStatisticField for all features in the bin.
AggregateField outStatistic = new()
{
    OnStatisticField = "Population",
    StatisticType = AggregateStatisticType.Sum
};
```
