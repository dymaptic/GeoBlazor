## Heatmap renderer parameters

<!-- key: dymaptic.GeoBlazor.Model.HeatmapRendererParameters#class:HeatmapRendererParameters#1 hash: 9bebbcfb84efdefd -->

```csharp
// ArcGIS: heatmapRendererCreator.updateRenderer({ renderer, fadeRatio }). GeoBlazor has no heatmap creator;
// FadeRatio is the one input in the sample that the parameters record carries.
var layer = new FeatureLayer(
    "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/USA_County_Crops_2007/FeatureServer/0");

var parameters = new HeatmapRendererParameters(FadeRatio: 0.7, Layer: layer);
```
