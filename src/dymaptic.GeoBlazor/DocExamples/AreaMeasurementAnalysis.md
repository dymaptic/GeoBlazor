## Measure an area and read the result

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurementAnalysis#class:AreaMeasurementAnalysis#1 hash: b9be1e882549d2dc -->

```csharp
// ArcGIS: view.analyses.add(analysis), then await view.whenAnalysisView(analysis).
AreaMeasurementAnalysis analysis = new(new Polygon());

await mapView.AddToAnalyses(analysis);

// The view raises an analysis view for the new analysis; its result appears once the user finishes drawing.
IAnalysisView2DUnion? analysisView = await mapView.WhenAnalysisView(analysis);
AreaMeasurementResult? result = (analysisView as AreaMeasurementAnalysisView2D)?.Result;
```

## Cancel a placement operation

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurementAnalysis#class:AreaMeasurementAnalysis#2 hash: d22f5a0072fb960d -->

```csharp
// ArcGIS cancels analysisView.place() with an AbortController. GeoBlazor takes a CancellationToken.
using CancellationTokenSource cancellation = new();

Task<AreaMeasurementPlacementResult?> placement = analysisView.Place(cancellation.Token);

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
