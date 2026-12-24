## Which vector tile layer drew a feature

<!-- key: dymaptic.GeoBlazor.Model.VectorTileGraphicOrigin#class:VectorTileGraphicOrigin#1 hash: ac5d4c78fd2c2e59 -->

```csharp
// ArcGIS: result.graphic?.origin?.layerId, then vectorTileLayer.getStyleLayer(layerId).
// GeoBlazor: the graphic's Origin is a VectorTileGraphicOrigin that names the layer itself.
ViewHitTestResult? hitTest = await mapView.HitTest(clickEvent);

if (hitTest?.Results.OfType<GraphicHit>().FirstOrDefault() is { Graphic.Origin: VectorTileGraphicOrigin origin })
{
    VectorTileLayer layer = origin.OriginLayer;
    // The origin carries the layer, not the style layer id, so pass an id you already know.
    string? styleLayer = await layer.GetStyleLayer(styleLayerId);
}
```
