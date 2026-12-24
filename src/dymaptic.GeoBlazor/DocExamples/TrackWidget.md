## Error

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TrackWidget#property:Error#1 hash: 3ed8bea767fb646e -->

```csharp
// ArcGIS reads track.viewModel.state and track.viewModel.error. GeoBlazor exposes the error on the widget.
if (track.Error is not null)
{
    Console.Error.WriteLine(track.Error);
}
```

## Geolocation options

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TrackWidget#property:GeolocationOptions#1 hash: 5004e48041b2a939 -->

```csharp
TrackWidget track = new()
{
    GeolocationOptions = new PositionOptions
    {
        MaximumAge = 0,
        Timeout = 15000,
        EnableHighAccuracy = true
    }
};
```

## Graphic

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TrackWidget#property:Graphic#1 hash: d1ff533c333b1b8f -->

```csharp
// The graphic drawn at the user's location: a blue marker with a light outline.
track.Graphic = new Graphic(symbol: new SimpleMarkerSymbol(
    color: new MapColor("blue"),
    size: "12px",
    outline: new Outline(color: new MapColor("#efefef"), width: 1.5)));
```

## Position filter function

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TrackWidget#property:PositionFilterFunction#1 hash: dfd54531625fa768 -->

```csharp
// Exclude locations outside an extent. GeoBlazor takes the filter as an expression.
track.OnPositionFilterFunction = position =>
    Task.FromResult(geofenceExtent.Contains(position.Position.Coords!));
```
