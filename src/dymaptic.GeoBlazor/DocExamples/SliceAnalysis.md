## Create slice analysis

<!-- key: dymaptic.GeoBlazor.Components.SliceAnalysis#class:SliceAnalysis#1 hash: b90bd1a487f0783d -->

```razor
@* The analysis joins the view by rendering as a child of SceneView. *@
<SceneView>
    <WebScene />
    <SliceAnalysis TiltEnabled="true">
        <SlicePlane Position="@_position" Width="50" Height="50" Tilt="45" />
    </SliceAnalysis>
</SceneView>

@code {
    private Point _position = new(longitude: -118, latitude: 34, z: 0);
}
```

## Retrieve analysis view

<!-- key: dymaptic.GeoBlazor.Components.SliceAnalysis#class:SliceAnalysis#2 hash: 7377609db0bcad3c -->

```razor
@* Use OnViewAnalysisViewCreate event to capture the analysis view when it's created. *@
<SceneView OnViewAnalysisViewCreateFunction="@HandleAnalysisViewCreate">
    <WebScene />
    <SliceAnalysis @ref="_analysis" TiltEnabled="true">
        <SlicePlane Position="@_position" Width="50" Height="50" Tilt="45" />
    </SliceAnalysis>
</SceneView>

@code {
    private SliceAnalysis? _analysis;
    private SliceAnalysisView3D? _analysisView;
    private readonly Point _position = new(Longitude: -118, Latitude: 34, Z: 0);
    
    private async Task HandleAnalysisViewCreate(AnalysisViewCreateEvent createEvent)
    {
        if (createEvent.AnalysisView is SliceAnalysisView3D sliceView)
        {
            _analysisView = sliceView;
            await _analysisView.SetActive(true);
        }
    }
}
```

## Pick layer to exclude

<!-- key: dymaptic.GeoBlazor.Components.SliceAnalysis#class:SliceAnalysis#4 hash: 39dc70a9cb9c35a3 -->

```csharp
// ArcGIS: uses AbortController.signal. GeoBlazor: uses CancellationToken.
var cts = new CancellationTokenSource();

try
{
    await analysisView.PickLayerToExclude(cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Picking excluded layers operation was canceled.");
}

// Cancel the operation at some later point
cts.Cancel();
```
