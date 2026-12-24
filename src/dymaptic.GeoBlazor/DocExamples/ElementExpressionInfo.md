## Expression

<!-- key: dymaptic.GeoBlazor.Model.ElementExpressionInfo#property:Expression#1 hash: f243db2d5f90a661 -->

```csharp
// ArcGIS: popupTemplate.content = [{ type: "expression", expressionInfo: { expression } }].
// GeoBlazor: ExpressionContent wraps the same ElementExpressionInfo.
var expressionInfo = new ElementExpressionInfo
{
    Expression = """
        var attributes = {
          "No School": $feature.no_school + $feature.some_primary,
          "Primary": $feature.primary_complete + $feature.some_secondary,
          "Secondary": $feature.secondary_complete + $feature.some_highSchool,
          "High School": $feature.highSchool_diploma + $feature.highSchool_ged + $feature.some_college,
          "College/University": $feature.associates + $feature.bachelors + $feature.masters
            + $feature.doctorate + $feature.professional
        };

        return { attributes: attributes };
        """
};

var popupTemplate = new PopupTemplate
{
    Title = "Educational Attainment",
    Content = new Content[] { new ExpressionContent(expressionInfo) }
};
```

## Cluster popup expression

<!-- key: dymaptic.GeoBlazor.Model.ElementExpressionInfo#class:ElementExpressionInfo#1 hash: e814c5d0555a7a9c -->

```csharp
// ArcGIS: layer.featureReduction = { type: "cluster", popupTemplate: { … } }.
// GeoBlazor: FeatureReductionCluster carries the popup template, and the layer takes it asynchronously.
var featureReduction = new FeatureReductionCluster
{
    PopupTemplate = new PopupTemplate
    {
        Title = "Power plant summary",
        Content = new Content[]
        {
            new ExpressionContent(new ElementExpressionInfo
            {
                Expression = """
                    Expects($aggregatedFeatures, "fuel1", "capacity_mw")

                    var statsFS = GroupBy($aggregatedFeatures,
                      [{ name: 'Type', expression: 'fuel1' }],
                      [{ name: 'capacity_total', expression: 'capacity_mw', statistic: 'SUM' },
                       { name: 'num_features', expression: '1', statistic: 'COUNT' }]);

                    var ordered = OrderBy(statsFS, 'num_features DESC');
                    var list = "<ol>";

                    for (var group in ordered) {
                      list += `<li>${group.Type} (${Text(group.num_features, "#,###")})</li>`;
                    }

                    return { text: `${list}</ol>` };
                    """
            })
        }
    }
};

var featureLayer = new FeatureLayer(
    "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

await featureLayer.SetFeatureReduction(featureReduction);
```
