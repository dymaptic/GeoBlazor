## The analysis view for a 2D distance measurement

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurementAnalysisView2D#class:DistanceMeasurementAnalysisView2D#1 hash: a401dcb0b719366c -->

```csharp
// ArcGIS: view.analyses.add(analysis) then view.whenAnalysisView(analysis).
// GeoBlazor awaits the same request and returns the view for the analysis.
var analysis = new DistanceMeasurementAnalysis();

IAnalysisView2DUnion? analysisView = await mapView.WhenAnalysisView(analysis);
DistanceMeasurementAnalysisView2D? distanceView = analysisView as DistanceMeasurementAnalysisView2D;
```
