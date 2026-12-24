## A dimension analysis with one length dimension

<!-- key: dymaptic.GeoBlazor.Components.DimensionAnalysis#class:DimensionAnalysis#1 hash: b64374279285bb4c -->

```razor
<SceneView Longitude="-117.19" Latitude="34.05" Zoom="15">
    @* ArcGIS: view.analyses.add(analysis). GeoBlazor: the view takes the analysis as a child component. *@
    <DimensionAnalysis Dimensions="@_dimensions">
        <DimensionSimpleStyle Color="@(new MapColor(255, 255, 255))" />
    </DimensionAnalysis>
</SceneView>

@code {
    // A dimension is data, not a component, so the list is built in code.
    private readonly IReadOnlyList<LengthDimension> _dimensions =
    [
        new LengthDimension(StartPoint: new Point(-117.19, 34.05), EndPoint: new Point(-117.18, 34.06))
    ];
}
```

## Read the measured results

<!-- key: dymaptic.GeoBlazor.Components.DimensionAnalysis#class:DimensionAnalysis#2 hash: fb90157f341e4f5b -->

```csharp
// ArcGIS: view.whenAnalysisView(analysis) then analysisView.results.
// GeoBlazor hands the analysis view to the view's OnViewAnalysisViewCreate event.
static async Task ReadResults(AnalysisViewCreateEvent createEvent)
{
    if (createEvent.AnalysisView is not DimensionAnalysisView3D dimensionView)
    {
        return;
    }

    IReadOnlyList<LengthDimensionResult>? results = await dimensionView.GetResults();

    foreach (LengthDimensionResult result in results ?? [])
    {
        Console.WriteLine($"{result.Length?.Value} {result.Length?.Unit}");
    }
}
```

## Let the user select and edit the dimensions

<!-- key: dymaptic.GeoBlazor.Components.DimensionAnalysis#class:DimensionAnalysis#4 hash: d5f58df2b75c30ac -->

```csharp
// ArcGIS: analysisView.interactive = true.
if (createEvent.AnalysisView is DimensionAnalysisView3D dimensionView)
{
    dimensionView.Interactive = true;
}
```
