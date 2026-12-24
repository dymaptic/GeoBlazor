## Video widget

<!-- key: dymaptic.GeoBlazor.Components.Widgets.VideoWidget#class:VideoWidget#1 hash: 69882c7f3e634bf7 -->

```razor
@* ArcGIS renders an empty arcgis-video element. GeoBlazor's VideoWidget is the same component. *@
<VideoWidget />
```

## Video layer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.VideoWidget#class:VideoWidget#2 hash: 789c7725e6c4c826 -->

```csharp
VideoLayer videoLayer = new(url: "YOUR_VIDEO_LAYER_URL");
await videoLayer.Load();

// The widget plays the layer once it is loaded.
videoWidget.Layer = videoLayer;
```
