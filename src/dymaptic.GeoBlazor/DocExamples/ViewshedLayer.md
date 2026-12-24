## Viewshed analysis as a layer's source

<!-- key: dymaptic.GeoBlazor.Components.Layers.ViewshedLayer#class:ViewshedLayer#1 hash: b2ff440b90c69ded -->

```razor
@* ArcGIS passes the analysis as source; GeoBlazor renders it as a child of the layer. *@
<SceneView CameraHeading="0" CameraTilt="60">
    <Map>
        <ViewshedLayer>
            <ViewshedAnalysis>
                <Viewshed Observer="@_observer"
                          FarDistance="900"
                          Heading="64"
                          Tilt="84"
                          HorizontalFieldOfView="85"
                          VerticalFieldOfView="52" />
            </ViewshedAnalysis>
        </ViewshedLayer>
    </Map>
</SceneView>

@code {
    // The analyst's position: longitude and latitude rather than the JavaScript point literal.
    private readonly Point _observer = new(longitude: -118.24, latitude: 34.05, z: 2);
}
```

## Place and edit viewsheds interactively

<!-- key: dymaptic.GeoBlazor.Components.Layers.ViewshedLayer#class:ViewshedLayer#2 hash: 882e79fc847368c9 -->

```csharp
// ArcGIS: view.whenLayerView(layer), then layerView.interactive = true.
await layerView.SetInteractive(true);

// ArcGIS cancels placement with an AbortController; GeoBlazor cancels with a CancellationToken.
using var cancellation = new CancellationTokenSource();

try
{
    ViewshedPlacementResult? result = await layerView.Place(cancellation.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}

// Cancel the placement operation at some later point.
await cancellation.CancelAsync();
```
