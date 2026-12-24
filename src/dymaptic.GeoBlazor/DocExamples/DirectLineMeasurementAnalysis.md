## Measure a line between two points

<!-- key: dymaptic.GeoBlazor.Components.DirectLineMeasurementAnalysis#class:DirectLineMeasurementAnalysis#1 hash: 079a08074ff15431 -->

```csharp
// ArcGIS: new DirectLineMeasurementAnalysis({ startPoint, endPoint, unit }) then view.analyses.add(analysis).
// GeoBlazor: the analysis joins the scene view through SetAnalyses.
var analysis = new DirectLineMeasurementAnalysis(
    endPoint: new Point(-117.18, 34.06),
    startPoint: new Point(-117.19, 34.05),
    unit: SystemOrLengthUnit.Imperial);

await sceneView.SetAnalyses(analysis);
```
