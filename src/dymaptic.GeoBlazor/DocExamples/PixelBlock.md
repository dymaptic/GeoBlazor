## Read the pixels from an imagery layer

<!-- key: dymaptic.GeoBlazor.Components.PixelBlock#property:Pixels#1 hash: e6cd3b9be485073e -->

```csharp
// ArcGIS: imgLyr.pixelData.pixelBlock.pixels holds one array per band.
// GeoBlazor exposes the pixel buffer as a stream, with the block dimensions beside it.
PixelBlock? pixelBlock = imageryLayer.PixelData?.PixelBlock;

Stream? pixels = pixelBlock?.Pixels;
int? width = pixelBlock?.Width;
int? height = pixelBlock?.Height;
```
