## Opacity from a field and a normalization field

<!-- key: dymaptic.GeoBlazor.Model.OpacityVisualVariableParameters#class:OpacityVisualVariableParameters#1 hash: 2ee2a493b42dd55e -->

```csharp
// ArcGIS: opacityVariableCreator.createVisualVariable({ layer, field, normalizationField }) computes the
// stops from statistics. GeoBlazor has no smart-mapping creator, so the OpacityVariable is built from the
// same two fields and its stops are supplied directly.
OpacityVariable opacityVariable = new()
{
    Field = "POP_POVERTY",
    NormalizationField = "TOTPOP_CY",
    Stops =
    [
        new OpacityStop { Value = 0, Opacity = 1 },
        new OpacityStop { Value = 100, Opacity = 0.2 }
    ]
};

await featureLayer.SetRenderer(new SimpleRenderer { VisualVariables = [opacityVariable] });
```

## Opacity from an Arcade expression

<!-- key: dymaptic.GeoBlazor.Model.OpacityVisualVariableParameters#class:OpacityVisualVariableParameters#2 hash: 7be5818f00e5b048 -->

```csharp
// ArcGIS: opacityVariableCreator.createVisualVariable({ valueExpression, valueExpressionTitle, view }).
// GeoBlazor: the same expression and title on the OpacityVariable; the view takes no part, because the
// variable is computed from the expression rather than from the view's statistics.
OpacityVariable opacityVariable = new()
{
    ValueExpression = "($feature.POP_POVERTY / $feature.TOTPOP_CY) * 100",
    ValueExpressionTitle = "% of people living in poverty",
    Stops =
    [
        new OpacityStop { Value = 0, Opacity = 1 },
        new OpacityStop { Value = 100, Opacity = 0.2 }
    ]
};

await featureLayer.SetRenderer(new SimpleRenderer { VisualVariables = [opacityVariable] });
```
