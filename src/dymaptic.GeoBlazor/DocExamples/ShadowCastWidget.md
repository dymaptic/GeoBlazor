## Connect a shadow cast analysis

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ShadowCastWidget#property:Analysis#2 hash: 3b5681e822530ef9 -->

```csharp
// ArcGIS builds the analysis, adds it to view.analyses and assigns it to the shadow cast component.
// GeoBlazor does the same with the view's Analyses parameter and the widget's Analysis parameter.
var analysis = new ShadowCastAnalysis();

sceneView.Analyses = [analysis];
shadowCastWidget.Analysis = analysis;
```
