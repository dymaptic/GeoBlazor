## Expression

<!-- key: dymaptic.GeoBlazor.Model.LayerExpressionInfo#property:Expression#1 hash: abfa217c8d94ff76 -->

```csharp
// ArcGIS: expressionInfo.expression = "…". GeoBlazor: LayerExpressionInfo holds the layer-side Arcade
// expression, and AggregateField.OnStatisticExpression is the member that takes one.
var expressionInfo = new LayerExpressionInfo
{
    Expression = "($feature.Asian / $feature.TOT_POP) * 100"
};

var aggregateField = new AggregateField
{
    Alias = "Asian population share",
    Name = "asian_share",
    OnStatisticExpression = expressionInfo,
    StatisticType = AggregateStatisticType.Avg
};
```

## Layer expression info

<!-- key: dymaptic.GeoBlazor.Model.LayerExpressionInfo#class:LayerExpressionInfo#1 hash: e6a5a2bf11ed086c -->

```csharp
// ArcGIS: new ExpressionInfo({ title, returnType, expression }).
// GeoBlazor: the same three values on the LayerExpressionInfo constructor.
var expressionInfo = new LayerExpressionInfo(
    Expression: "$feature.population / AreaGeodetic($feature, 'square-kilometers')",
    ReturnType: ExpressionInfoReturnType.Number,
    Title: "Population per square kilometer");
```
