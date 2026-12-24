## Create and retrieve layer view

<!-- key: dymaptic.GeoBlazor.Components.ViewshedLayerView#class:ViewshedLayerView#1 hash: 4e899dd98ebd8dec -->

```razor
@* Add a viewshed layer to the map and retrieve its layer view *@
<MapView @ref="_view">
    <Map>
        <ViewshedLayer @ref="_viewshedLayer" />
    </Map>
</MapView>

@code {
    private MapView? _view;
    private ViewshedLayer? _viewshedLayer;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender && _view is not null && _viewshedLayer is not null)
        {
            var layerView = await _view.WhenLayerView(_viewshedLayer) as ViewshedLayerView;
        }
    }
}
```

## Create viewsheds with cancellation

<!-- key: dymaptic.GeoBlazor.Components.ViewshedLayerView#parameter:CreateViewsheds.Options#1 hash: bd3b6f5e0d40d1d0 -->

```csharp
// Create viewsheds with ability to cancel the operation
var cancellationTokenSource = new CancellationTokenSource();

try
{
    await viewshedLayerView.CreateViewsheds(cancellationTokenSource.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Creation operation was canceled.");
}

// Cancel the operation at some later point
cancellationTokenSource.Cancel();
```

## Place viewshed with cancellation

<!-- key: dymaptic.GeoBlazor.Components.ViewshedLayerView#parameter:Place.Options#1 hash: 6d12ea6e6908edbe -->

```csharp
// Place a viewshed interactively with ability to cancel
var cancellationTokenSource = new CancellationTokenSource();

try
{
    ViewshedPlacementResult? result = await viewshedLayerView.Place(cancellationTokenSource.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}

// Cancel the operation at some later point
cancellationTokenSource.Cancel();
```
