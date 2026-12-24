## Color variable with a normalization field

<!-- key: dymaptic.GeoBlazor.Components.ColorVariable#class:ColorVariable#1 hash: d472069e7ca74fce -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Census/FeatureServer/0">
    <SimpleRenderer>
        @* ArcGIS assigns renderer.visualVariables = [colorVisVar]. GeoBlazor renders the variable as
           a child of the renderer, where stops and legend options are children of the variable. *@
        <ColorVariable Field="POPULATION" NormalizationField="SQ_KM">
            <ColorStop Value="30" Color="@(new MapColor("#fffcd4"))" />
            <ColorStop Value="6000" Color="@(new MapColor("#0d2644"))" />
            <VisualVariableLegendOptions Title="Population per square kilometer" />
        </ColorVariable>
    </SimpleRenderer>
</FeatureLayer>
```

## Color variable from an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.ColorVariable#class:ColorVariable#2 hash: c7e95fac51e90271 -->

```csharp
// ArcGIS: renderer.visualVariables = [{ type: "color", valueExpression: …, stops: […] }].
// The expression's title doubles as the legend label for the variable.
var colorVisVar = new ColorVariable
{
    ValueExpression = "($feature.TOT_VOTES / $feature.REG_VOTERS) * 100",
    ValueExpressionTitle = "Voter Turnout",
    Stops =
    [
        new ColorStop(value: 30, color: new MapColor("#fffcd4")),
        new ColorStop(value: 70, color: new MapColor("#0d2644"))
    ]
};
```
