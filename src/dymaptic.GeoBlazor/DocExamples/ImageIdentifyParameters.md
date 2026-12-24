## Identify with the view's pixel size

<!-- key: dymaptic.GeoBlazor.Model.ImageIdentifyParameters#property:PixelSize#1 hash: 05b32ce3a940427c -->

```csharp
// ArcGIS: an ImageIdentifyParameters record holding { geometry, pixelSize } goes to layer.identify(params).
// GeoBlazor: ImageryLayer.Identify takes those members as arguments, and pixelSize is a Point, not a record.
double? resolution = mapView.Resolution;
Extent? extent = await mapView.GetExtent();

ImageIdentifyResult? result = await imageryLayer.Identify(
    geometry: extent,
    pixelSize: new Point(x: resolution, y: resolution));

// The result carries the pixel's catalog item, its location and its value.
Console.WriteLine($"{result?.Name}: {result?.Value}");
```
