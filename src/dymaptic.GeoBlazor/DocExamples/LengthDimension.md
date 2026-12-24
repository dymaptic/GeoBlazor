## Add a length dimension to a dimension analysis

<!-- key: dymaptic.GeoBlazor.Model.LengthDimension#class:LengthDimension#1 hash: fc164d8f17ec84b2 -->

```csharp
// ArcGIS: view.analyses.add(new DimensionAnalysis({ dimensions: [lengthDimension] })).
// GeoBlazor: the analysis is handed to the view reference, and its dimensions are the same record.
LengthDimension lengthDimension = new(
    MeasureType: LengthDimensionMeasureType.Vertical,
    StartPoint: new Point(x: 265, y: 24, z: 26, spatialReference: new SpatialReference(wkid: 32610)),
    EndPoint: new Point(x: 265, y: 24, z: 38, spatialReference: new SpatialReference(wkid: 32610)),
    Orientation: 90,
    Offset: 2);

var dimensionAnalysis = new DimensionAnalysis(dimensions: [lengthDimension]);

// mapView is the @ref of the MapView or SceneView the analysis renders on.
await mapView.AddToAnalyses(dimensionAnalysis);
```
