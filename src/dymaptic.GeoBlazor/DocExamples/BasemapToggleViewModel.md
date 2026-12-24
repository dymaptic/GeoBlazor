## Basemap toggle view model

<!-- key: dymaptic.GeoBlazor.Components.BasemapToggleViewModel#class:BasemapToggleViewModel#1 hash: e0d181f495a23188 -->

```csharp
// ArcGIS autocasts { view, nextBasemap } into a BasemapToggleViewModel. GeoBlazor's view model takes the
// next basemap only, and the widget supplies the view. A string converts to a Basemap by its BasemapId.
var viewModel = new BasemapToggleViewModel
{
    NextBasemap = "hybrid"
};
```
