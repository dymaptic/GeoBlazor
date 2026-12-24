## Hide a layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Layer#property:Visible#1 hash: 194171968cf49aad -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// ArcGIS: layer.visible = false. GeoBlazor has the same property, plus an awaited setter
// that also pushes the change to the JavaScript layer.
layer.Visible = false;
await layer.SetVisible(false);

bool? isVisible = await layer.GetVisible();
```
