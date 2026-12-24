## Highlight extreme values in an imagery tile layer

<!-- key: dymaptic.GeoBlazor.Components.ImageryTileLayerView#parameter:Highlight.Options#1 hash: dd382a84ad74525d -->

```csharp
// ArcGIS: layerView.highlight({ pixelRanges: [[-50,-40],[40,50]], bandId: 0 }).
// GeoBlazor passes the same ranges as JSON range strings alongside the band id.
var target = new SingleBandPixelHighlightTarget(pixelRanges: ["[-50,-40]", "[40,50]"], bandId: 0);
ResourceHandle? handle = await _imageryTileLayerView.Highlight(target);
```
