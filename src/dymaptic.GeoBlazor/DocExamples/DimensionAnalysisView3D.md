## The analysis view for a dimension analysis

<!-- key: dymaptic.GeoBlazor.Components.DimensionAnalysisView3D#class:DimensionAnalysisView3D#1 hash: 9b946384a1c1cac8 -->

```razor
<SceneView Longitude="-117.19" Latitude="34.05" Zoom="15" OnViewAnalysisViewCreate="OnAnalysisViewCreate">
    @* ArcGIS: new DimensionAnalysis() then view.analyses.add(analysis). *@
    <DimensionAnalysis />
</SceneView>

@code {
    // The view arrives here, where ArcGIS resolves view.whenAnalysisView(analysis).
    private Task OnAnalysisViewCreate(AnalysisViewCreateEvent createEvent)
    {
        if (createEvent.AnalysisView is DimensionAnalysisView3D dimensionView)
        {
            _dimensionView = dimensionView;
        }

        return Task.CompletedTask;
    }

    private DimensionAnalysisView3D? _dimensionView;
}
```

## Cancel a dimension placement

<!-- key: dymaptic.GeoBlazor.Components.DimensionAnalysisView3D#parameter:CreateLengthDimensions.Options#1 hash: 39379bd82fd35401 -->

```csharp
// ArcGIS passes an AbortController signal to createLengthDimensions. GeoBlazor takes a CancellationToken.
using var cancellation = new CancellationTokenSource();

try
{
    await dimensionView.CreateLengthDimensions(cancellation.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}
```

## One result by index

<!-- key: dymaptic.GeoBlazor.Components.DimensionAnalysisView3D#property:Results#1 hash: 62abc15dfd9f8607 -->

```csharp
// ArcGIS: analysisView.results.at(dimensionIdx). GeoBlazor returns the whole list; index it.
IReadOnlyList<LengthDimensionResult>? results = await dimensionView.GetResults();
LengthDimensionResult? result = results?.ElementAtOrDefault(dimensionIndex);
```

## The result for a known dimension

<!-- key: dymaptic.GeoBlazor.Components.DimensionAnalysisView3D#property:Results#2 hash: b0441e3c292deb63 -->

```csharp
// ArcGIS: analysisView.results.find((result) => result.dimension === dimensionObject).
// GeoBlazor compares the same dimension objects.
IReadOnlyList<LengthDimensionResult>? results = await dimensionView.GetResults();
LengthDimensionResult? result = results?.FirstOrDefault(r => r.Dimension == dimension);
```
