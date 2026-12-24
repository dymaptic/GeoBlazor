## Compute service areas for a walking distance

<!-- key: dymaptic.GeoBlazor.Model.ServiceAreaParameters#property:ApiKey#1 hash: 8c049448b29a9889 -->

```csharp
// ArcGIS: solve(url, serviceAreaParameters). GeoBlazor builds the same record, and
// ServiceAreaService.Solve takes these values as its own arguments.
var spatialReference = new SpatialReference(wkid: 102100);
var start = new Graphic(new Point(x: -13039204.06, y: 4031816.24, spatialReference: spatialReference));

var parameters = new ServiceAreaParameters
{
    ApiKey = apiKey,
    Facilities = new FeatureSet(Features: [start]),
    DefaultBreaks = [2.5],
    TravelDirection = TravelDirection.ToFacility,
    OutSpatialReference = spatialReference,
    TrimOuterPolygon = true
};
```
