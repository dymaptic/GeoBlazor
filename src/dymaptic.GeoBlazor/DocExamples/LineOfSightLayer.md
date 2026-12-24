## Line of sight analysis

<!-- key: dymaptic.GeoBlazor.Components.Layers.LineOfSightLayer#class:LineOfSightLayer#1 hash: 437fbffe499534d8 -->

```razor
<SceneView Zoom="14" Latitude="34.0561" Longitude="-117.1957">
    <Map>
        @* ArcGIS creates a LineOfSightAnalysis and passes it to the layer. GeoBlazor nests the same parts as
           components: one observer, then zero or more targets. *@
        <LineOfSightLayer>
            <LineOfSightAnalysis>
                <LineOfSightAnalysisObserver>
                    <Point Longitude="-117.1957" Latitude="34.0561" Z="300" />
                </LineOfSightAnalysisObserver>
                <LineOfSightAnalysisTarget>
                    <Point Longitude="-117.19" Latitude="34.06" Z="0" />
                </LineOfSightAnalysisTarget>
            </LineOfSightAnalysis>
        </LineOfSightLayer>
    </Map>
</SceneView>
```

## Read the results and edit the analysis

<!-- key: dymaptic.GeoBlazor.Components.Layers.LineOfSightLayer#class:LineOfSightLayer#2 hash: af88cad4fc06a6b8 -->

```csharp
// ArcGIS waits out view.updating with reactiveUtils, then calls whenLayerView. GeoBlazor's WhenLayerView
// resolves once the layer view exists, so no watcher is needed.
LayerView? layerView = await view.WhenLayerView(lineOfSightLayer);

if (layerView is LineOfSightLayerView lineOfSightView)
{
    IReadOnlyList<LineOfSightAnalysisResult>? results = lineOfSightView.Results;

    // Let the user edit the existing analysis interactively.
    await lineOfSightView.SetInteractive(true);
}
```

## Cancel a placement

<!-- key: dymaptic.GeoBlazor.Components.Layers.LineOfSightLayer#class:LineOfSightLayer#3 hash: 30e2efc41e8fa039 -->

```csharp
// ArcGIS passes an AbortController's signal to layerView.place(). GeoBlazor forwards the same abort signal
// for a CancellationToken, so canceling the token is what cancels the placement.
using CancellationTokenSource cancellation = new();

// Stands in for a Cancel button clicked five seconds later.
_ = Task.Delay(TimeSpan.FromSeconds(5)).ContinueWith(_ => cancellation.Cancel());

try
{
    await lineOfSightView.Place(cancellation.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}
```
