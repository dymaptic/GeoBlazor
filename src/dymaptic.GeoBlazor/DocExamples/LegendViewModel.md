## Legend with its own view model

<!-- key: dymaptic.GeoBlazor.Components.LegendViewModel#class:LegendViewModel#1 hash: 34fdb2cf5dae822c -->

```razor
@* ArcGIS builds a Legend with a LegendViewModel over the same view. GeoBlazor renders the
   legend as a widget child of the view and hands it the view model. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <LegendWidget ViewModel="@_legendViewModel" Position="OverlayPosition.BottomLeft" />
</MapView>

@code {
    private readonly LegendViewModel _legendViewModel = new();
}
```

## Hide layers that are not in the current view

<!-- key: dymaptic.GeoBlazor.Components.LegendViewModel#property:HideLayersNotInCurrentView#1 hash: 008104961102074f -->

```csharp
// ArcGIS: legend.viewModel.hideLayersNotInCurrentView = true.
await _legendViewModel.SetHideLayersNotInCurrentView(true);
```

## Show every layer regardless of its visibility

<!-- key: dymaptic.GeoBlazor.Components.LegendViewModel#property:RespectLayerVisibility#1 hash: c79e694904e57caf -->

```csharp
// ArcGIS: legend.respectLayerVisibility = false, which keeps legend entries for layers that
// minScale, maxScale or legendEnabled would otherwise hide.
await _legendViewModel.SetRespectLayerVisibility(false);
```
