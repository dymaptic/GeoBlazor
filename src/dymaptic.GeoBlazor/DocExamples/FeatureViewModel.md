## Set the feature the view model shows

<!-- key: dymaptic.GeoBlazor.Components.FeatureViewModel#property:Graphic#1 hash: d4e02f9680680a59 -->

```csharp
// ArcGIS: feature.viewModel.graphic = new Graphic({ geometry, attributes, symbol, popupTemplate }).
// GeoBlazor assigns the same Graphic to the view model.
var graphic = new Graphic(
    new Point(-118.805, 34.027),
    new SimpleMarkerSymbol(color: new MapColor("blue"), size: 8, style: SimpleMarkerSymbolStyle.Square),
    attributes: new AttributesDictionary(new Dictionary<string, object?>
    {
        ["name"] = "Spruce",
        ["family"] = "Pinaceae",
        ["count"] = 126
    }));

var featureViewModel = new FeatureViewModel { Graphic = graphic };
```

## Move the feature to the clicked point

<!-- key: dymaptic.GeoBlazor.Components.FeatureViewModel#property:Location#1 hash: b9fde6ff49d33f4b -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13" OnViewClick="OnMapClick">
    <Map />
</MapView>

@code {
    private FeatureViewModel? _featureViewModel;

    private async Task OnMapClick(ClickEvent clickEvent)
    {
        if (_featureViewModel is not null)
        {
            // ArcGIS: view.on("click", e => feature.viewModel.location = e.mapPoint).
            await _featureViewModel.SetLocation(clickEvent.MapPoint);
        }
    }
}
```
