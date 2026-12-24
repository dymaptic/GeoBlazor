## Analysis view for an area measurement analysis

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurementAnalysisView3D#class:AreaMeasurementAnalysisView3D#1 hash: 4081f546d2aeed08 -->

```razor
@* ArcGIS: view.analyses.add(analysis), then await view.whenAnalysisView(analysis). A SceneView takes one
   analysis and reports the analysis view through its create event, which is the closest GeoBlazor call. *@
<SceneView OnViewAnalysisViewCreate="OnAnalysisViewCreate">
    <AreaMeasurementAnalysis />
</SceneView>

@code {
    private AreaMeasurementAnalysisView3D? _analysisView;

    private void OnAnalysisViewCreate(AnalysisViewCreateEvent createEvent)
    {
        // The analysis view holds the measurement result and drives interactive placement.
        _analysisView = createEvent.AnalysisView as AreaMeasurementAnalysisView3D;
    }
}
```

## Cancel a placement operation

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurementAnalysisView3D#parameter:Place.Options#1 hash: 1e1a921102ce182b -->

```csharp
// ArcGIS passes an AbortController signal in the place() options and catches AbortError.
// GeoBlazor takes a CancellationToken and throws OperationCanceledException instead.
var cancellation = new CancellationTokenSource();

try
{
    AreaMeasurementPlacementResult? result = await analysisView.Place(cancellation.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}

// Cancel the placement operation at some later point.
cancellation.Cancel();
```
