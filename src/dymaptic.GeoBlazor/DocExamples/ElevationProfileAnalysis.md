## Elevation profile along a line

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileAnalysis#class:ElevationProfileAnalysis#1 hash: fb09661856047b01 -->

```razor
@* ArcGIS adds the analysis to view.analyses; GeoBlazor renders it as a MapView child. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map />
    <ElevationProfileAnalysis Geometry="@_profileLine">
        <ElevationProfileLineGround Color="@(new MapColor(150, 75, 0))" />
    </ElevationProfileAnalysis>
</MapView>

@code {
    private readonly Polyline _profileLine = new();
}
```

## Read the results once the profile is computed

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileAnalysis#class:ElevationProfileAnalysis#2 hash: 54fb9589f10aa6ec -->

```csharp
// ArcGIS: view.whenAnalysisView(analysis), then reactiveUtils.watch on progress.
// GeoBlazor: WhenAnalysisView returns the analysis view; await its getters for the computed values.
ElevationProfileAnalysisView2D? analysisView = await mapView.WhenAnalysisView(analysis);

double? progress = await analysisView.GetProgress();

if (progress == 1)
{
    IReadOnlyList<ElevationProfileResult>? results = await analysisView.GetResults();
    ElevationProfileStatistics? statistics = await analysisView.GetStatistics();
}
```

## Cancel an interactive placement

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileAnalysis#class:ElevationProfileAnalysis#3 hash: 638243121aadbfab -->

```csharp
// ArcGIS cancels analysisView.place() with an AbortController. GeoBlazor takes a CancellationToken.
using CancellationTokenSource cancellation = new();

Task<ElevationProfilePlacementResult?> placement = analysisView.Place(cancellation.Token);

// Cancel the placement operation at some later point.
await cancellation.CancelAsync();

try
{
    await placement;
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}
```
