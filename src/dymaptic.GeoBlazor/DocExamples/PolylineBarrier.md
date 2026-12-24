## Count the polyline barriers

<!-- key: dymaptic.GeoBlazor.Model.PolylineBarrier#class:PolylineBarrier#1 hash: 6d03f77ac04c7dce -->

```csharp
// ArcGIS: routeLayer.polylineBarriers.length, then view.goTo(polylineBarriers[0].geometry).
// GeoBlazor: the barriers come back from GetPolylineBarriers, and one zooms as a Graphic.
IReadOnlyList<PolylineBarrier>? barriers = await routeLayer.GetPolylineBarriers();

Console.WriteLine($"The route contains {barriers?.Count} linear barriers");

if (barriers is { Count: > 0 })
{
    await mapView.GoTo(await barriers[0].ToGraphic());
}
```
