## A handle that removes a watcher

<!-- key: dymaptic.GeoBlazor.Components.ResourceHandle#class:ResourceHandle#1 hash: e9ee3d8e37c09b55 -->

```csharp
// ArcGIS returns a handle from reactiveUtils.watch and calls handle.remove() to stop watching.
// GeoBlazor has no watcher to hand out; the handles it returns come from calls such as
// LayerView.Highlight, and they remove what they created the same way.
ResourceHandle? _highlightHandle;

if (_highlightHandle is not null)
{
    await _highlightHandle.Remove();
}
```
