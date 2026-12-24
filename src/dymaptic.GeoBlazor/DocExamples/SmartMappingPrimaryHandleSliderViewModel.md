## Enable and sync the primary handle

<!-- key: dymaptic.GeoBlazor.Components.SmartMappingPrimaryHandleSliderViewModel#property:HandlesSyncedToPrimary#1 hash: 6daa96cfaa3f01d9 -->

```csharp
var slider = new ColorSliderWidget();

// ArcGIS sets primaryHandleEnabled and handlesSyncedToPrimary on slider.viewModel.
// GeoBlazor exposes both settings on the widget itself.
slider.PrimaryHandleEnabled = true;
slider.HandlesSyncedToPrimary = true;

// The awaited setters also push the change to the rendered slider.
await slider.SetPrimaryHandleEnabled(true);
await slider.SetHandlesSyncedToPrimary(true);
```
