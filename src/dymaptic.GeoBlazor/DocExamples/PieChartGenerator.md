## Predominant crop pie chart

<!-- key: dymaptic.GeoBlazor.Components.Logic.PieChartGenerator#parameter:CreateRenderer.Parameters#1 hash: 46efe99eb6f748d3 -->

```csharp
// ArcGIS: pieChartRendererCreator.createRenderer({ layer, view, attributes, … }). GeoBlazor's
// PieChartGenerator is a component resolved from dependency injection, and it takes the same options.
PieChartRendererResult result = await pieChartGenerator.CreateRenderer(
    layer: featureLayer,
    attributes:
    [
        new PieChartCreateRendererParamsAttributes(Field: "M217_07", Label: "Vegetables"),
        new PieChartCreateRendererParamsAttributes(Field: "M188_07", Label: "Cotton"),
        new PieChartCreateRendererParamsAttributes(Field: "M172_07", Label: "Wheat"),
        new PieChartCreateRendererParamsAttributes(Field: "M193_07", Label: "Soybeans"),
        new PieChartCreateRendererParamsAttributes(Field: "M163_07", Label: "Corn")
    ],
    shape: PieChartShape.Donut,
    includeSizeVariable: true,
    sizeOptimizationEnabled: true);

await featureLayer.SetRenderer(result.Renderer);
```

## Pie chart for a cluster layer

<!-- key: dymaptic.GeoBlazor.Components.Logic.PieChartGenerator#parameter:CreateRendererForClustering.Parameters#1 hash: 766c292e4c728a05 -->

```csharp
// ArcGIS: createRendererForClustering({ layer, shape }) returns a renderer and the fields it reads.
// GeoBlazor returns the same pair, which the layer's cluster reduction takes.
PieChartClusterRendererResult result =
    await pieChartGenerator.CreateRendererForClustering(featureLayer, shape: PieChartShape.Donut);
```
