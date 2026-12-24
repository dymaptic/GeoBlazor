## Read the origin of a hit graphic

<!-- key: dymaptic.GeoBlazor.Model.AnnotationFeatureGraphicOrigin#class:AnnotationFeatureGraphicOrigin#1 hash: a0254fc6e25f0021 -->

```csharp
// ArcGIS: graphic.origin.layer.id. GeoBlazor carries the same origin on Graphic, and LayerId is the
// GeoBlazor id of the layer the graphic came from.
ViewHitTestResult? hitTest = await view.HitTest(clickEvent,
    new HitTestOptions { IncludeByGeoBlazorId = [layer.Id] });

Graphic? graphic = hitTest?.Results.OfType<GraphicHit>().FirstOrDefault()?.Graphic;
Guid? originLayerId = graphic?.Origin?.LayerId;
```
