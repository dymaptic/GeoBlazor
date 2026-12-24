## Get analysis view for volume measurement

<!-- key: dymaptic.GeoBlazor.Components.VolumeMeasurementAnalysisView3D#class:VolumeMeasurementAnalysisView3D#1 hash: a422b77eb9b9fe91 -->

```csharp
// ArcGIS: view.whenAnalysisView(analysis). GeoBlazor: WhenAnalysisView returns the view.
var analysis = new VolumeMeasurementAnalysis();
await view.Analyses.Add(analysis);

VolumeMeasurementAnalysisView3D? analysisView = await view.WhenAnalysisView(analysis);
```

## Place with cancellation token

<!-- key: dymaptic.GeoBlazor.Components.VolumeMeasurementAnalysisView3D#parameter:Place.Options#1 hash: 0fa7c7dfc73a41b1 -->

```csharp
// ArcGIS: place({ signal: abortController.signal }). GeoBlazor: Place accepts a CancellationToken.
var cancellationTokenSource = new CancellationTokenSource();

try
{
    VolumeMeasurementPlacementResult? result = await analysisView.Place(cancellationTokenSource.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}

// Cancel the placement at some point.
cancellationTokenSource.Cancel();
```
