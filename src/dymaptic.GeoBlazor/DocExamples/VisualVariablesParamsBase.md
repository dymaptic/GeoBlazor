## Renderer parameters for a time series

<!-- key: dymaptic.GeoBlazor.Model.VisualVariablesParamsBase#class:VisualVariablesParamsBase#3 hash: 486664d3d6fc5fe4 -->

```csharp
// ArcGIS: univariateColorSizeRendererCreator.createContinuousRenderer({ layer, dataSeriesName, view }).
// GeoBlazor has no renderer-creator helper, so the example shows the parameters record it would take, and the
// layer has to be one that carries the named data series ("ts0" in the sample).
var timeSeriesLayer = new FeatureLayer(
    "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/counties_politics_poverty/FeatureServer/0");

var parameters = new VisualVariablesParamsBase
{
    Layer = timeSeriesLayer,
    DataSeriesName = "ts0"
};
```

## Renderer parameters from an Arcade expression

<!-- key: dymaptic.GeoBlazor.Model.VisualVariablesParamsBase#class:VisualVariablesParamsBase#2 hash: 5650edb484a01d39 -->

```csharp
var layer = new FeatureLayer(
    "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/counties_politics_poverty/FeatureServer/0");

// ArcGIS also passes view and symbolOptions; GeoBlazor's record carries the layer and the visualization inputs.
var parameters = new VisualVariablesParamsBase
{
    Layer = layer,
    ValueExpression = "(($feature.votes_2016 - $feature.votes_2012) / $feature.votes_2016) * 100",
    ValueExpressionTitle = "Change in votes from 2012-2016",
    Theme = UnivariateTheme.AboveAndBelow,
    ColorOptions = new VisualVariablesParamsBaseColorOptions { IsContinuous = false }
};
```

## Renderer parameters from a field and a normalization field

<!-- key: dymaptic.GeoBlazor.Model.VisualVariablesParamsBase#class:VisualVariablesParamsBase#1 hash: 9415d501e8686c6c -->

```csharp
var layer = new FeatureLayer(
    "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/counties_politics_poverty/FeatureServer/0");

var parameters = new VisualVariablesParamsBase
{
    Layer = layer,
    Field = "POP_POVERTY",
    NormalizationField = "TOTPOP_CY"
};
```
