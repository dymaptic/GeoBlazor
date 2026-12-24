## Click

<!-- key: dymaptic.GeoBlazor.Events.ViewEventTypes#property:Click#1 hash: f218dae86cdb2dd2 -->

```razor
@* ArcGIS: view.on("click", …). GeoBlazor exposes the same event as MapView's OnViewClick. *@
<MapView Longitude="-117.1968" Latitude="34.0571" Zoom="12" OnViewClick="OnMapClick">
    <Map />
</MapView>

@code {
    private void OnMapClick(ClickEvent clickEvent)
    {
        Console.WriteLine(clickEvent.MapPoint);
    }
}
```

## Click and hit test

<!-- key: dymaptic.GeoBlazor.Events.ViewEventTypes#property:Click#2 hash: 8aa758cf2437c950 -->

```csharp
// hitTest checks whether any graphics in the view intersect the clicked screen point.
var screenPoint = new ScreenPoint { X = clickEvent.X, Y = clickEvent.Y };

HitTestResult? hit = await view.HitTest(screenPoint);
```

## Click and open a popup

<!-- key: dymaptic.GeoBlazor.Events.ViewEventTypes#property:Click#3 hash: e3141b825aff69fd -->

```csharp
// Overwrite the default click-for-popup behavior to show your own popup.
view.PopupEnabled = false;

double lat = Math.Round(clickEvent.MapPoint.Latitude!.Value * 1000) / 1000;
double lon = Math.Round(clickEvent.MapPoint.Longitude!.Value * 1000) / 1000;

popup.Location = clickEvent.MapPoint;
popup.Title = $"Reverse geocode: [{lon}, {lat}]";
popup.Content = "This is a point of interest";
popup.Open = true;
```

## Drag

<!-- key: dymaptic.GeoBlazor.Events.ViewEventTypes#property:Drag#1 hash: 69ac1ed32c8408ea -->

```razor
<MapView Longitude="-117.1968" Latitude="34.0571" Zoom="12" OnDrag="OnDrag">
    <Map />
</MapView>

@code {
    private void OnDrag(DragEvent dragEvent)
    {
        // The drag state is the event's Action.
        Console.WriteLine($"drag state {dragEvent.Action}");
    }
}
```
