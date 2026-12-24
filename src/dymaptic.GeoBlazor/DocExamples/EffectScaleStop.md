## Scale dependent effects

<!-- key: dymaptic.GeoBlazor.Components.EffectScaleStop#class:EffectScaleStop#1 hash: cbd70b42ec6ed410 -->

```csharp
// ArcGIS: includedEffect takes an array of { scale, value } stops. GeoBlazor holds one
// EffectItem per stop, and a bare string converts to an Effect with no scale.
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

var included = new Effect([
    new EffectItem("drop-shadow(3px, 3px, 4px) brightness(400%)", 36978595),
    new EffectItem("drop-shadow(2px, 2px, 3px) brightness(200%)", 18489297),
    new EffectItem("drop-shadow(1px, 1px, 2px)", 4622324)
]);

await layer.SetFeatureEffect(new FeatureEffect(
    excludedEffect: "brightness(80%)",
    includedEffect: included));
```
