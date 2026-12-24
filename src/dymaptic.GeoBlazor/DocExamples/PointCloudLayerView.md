## Highlight a hovered point cloud graphic

<!-- key: dymaptic.GeoBlazor.Components.PointCloudLayerView#parameter:Highlight.Options#1 hash: 9c6e632e4ee2c4f6 -->

```csharp
ResourceHandle? _hoverHighlight;

// ArcGIS hit tests on pointer-move, then highlights the hit graphic with the "temporary"
// options. GeoBlazor reaches the layer view through the layer's create event.
async Task OnPointerMove(PointerMoveEvent pointerEvent)
{
    ViewHitTestResult? response = await _view.HitTest(pointerEvent);
    GraphicHit? result = response?.Results.OfType<GraphicHit>().FirstOrDefault();

    if (result is null)
    {
        return;
    }

    if (_hoverHighlight is not null)
    {
        await _hoverHighlight.Remove();
    }

    _hoverHighlight = await _pointCloudLayerView.Highlight([result.Graphic], "temporary");
}
```
