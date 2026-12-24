## Control point for image-to-map georeferencing

<!-- key: dymaptic.GeoBlazor.Model.ControlPoint#class:ControlPoint#1 hash: d5276227c99d317c -->

```csharp
var controlPoint = new ControlPoint
{
    SourcePoint = new SourcePoint(0, 0),
    MapPoint = new Point(x: -180, y: 85)
};

// ArcGIS: an array of control point literals. GeoBlazor: the records go into the georeference.
var georeference = new ControlPointsGeoreference(ControlPoints: [controlPoint]);
```
