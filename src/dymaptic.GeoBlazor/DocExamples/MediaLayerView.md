## Highlight a media element by name

<!-- key: dymaptic.GeoBlazor.Components.MediaLayerView#parameter:Highlight.Options#1 hash: 418bb4320afbf239 -->

```csharp
// ArcGIS pushes a named entry into view.highlights, then highlights one element with it.
await _view.SetHighlights(
[
    new HighlightOptions(name: "mark", color: new MapColor("red"), fillOpacity: 0.5)
]);

IMediaElement element = _mediaLayerSource.Elements![0];
ResourceHandle? handle = await _mediaLayerView.Highlight(element, "mark");
```

## Turn on media element interactivity

<!-- key: dymaptic.GeoBlazor.Components.MediaLayerView#parameter:Interactive#1 hash: 96a3b1f3aa62268e -->

```csharp
// ArcGIS: mediaLayerView.interactive = true, then selects the first element.
await _mediaLayerView.SetInteractive(true);

IMediaElement firstElement = _mediaLayerSource.Elements![0];
await _mediaLayerView.SetSelectedElement(firstElement);
```

## Media layer view interactivity and selection

<!-- key: dymaptic.GeoBlazor.Components.MediaLayerView#property:Interactive#1 hash: 2316dcffd742b879 -->

```csharp
// ArcGIS sets both properties inside view.whenLayerView(...); GeoBlazor awaits a setter for each.
await _mediaLayerView.SetInteractive(true);
await _mediaLayerView.SetSelectedElement(_mediaLayerSource.Elements![0]);

bool? interactive = _mediaLayerView.Interactive;
IMediaElement? selected = _mediaLayerView.SelectedElement;
```
