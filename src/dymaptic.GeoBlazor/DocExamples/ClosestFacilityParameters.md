## Solve parameters with an API key

<!-- key: dymaptic.GeoBlazor.Model.ClosestFacilityParameters#property:ApiKey#1 hash: 57cc3d6a44a09ab6 -->

```csharp
// ArcGIS: solve(url, closestFacilityParameters). GeoBlazor has no closest-facility solve wrapper yet
// (RouteService.Solve and ServiceAreaService.Solve cover the other analyses), so the example stops here.
var spatialReference = new SpatialReference(wkid: 102100);

var start = new Graphic(new Point(x: -13656212.041436872, y: 5703897.952531632,
    spatialReference: spatialReference));

Graphic[] stores =
[
    new Graphic(new Point(longitude: -122.67484, latitude: 45.52087, spatialReference: spatialReference)),
    new Graphic(new Point(longitude: -122.68365, latitude: 45.52327, spatialReference: spatialReference)),
    new Graphic(new Point(longitude: -122.66406, latitude: 45.52378, spatialReference: spatialReference))
];

var closestFacilityParameters = new ClosestFacilityParameters(
    ApiKey: "YOUR_API_KEY",
    Incidents: new FeatureSet(SpatialReference: spatialReference, Features: [start]),
    Facilities: new FeatureSet(SpatialReference: spatialReference, Features: stores),
    DefaultTargetFacilityCount: 2);
```

## Incidents as a feature set

<!-- key: dymaptic.GeoBlazor.Model.ClosestFacilityParameters#property:Incidents#1 hash: d7d3986e5544f0b9 -->

```csharp
// ArcGIS: incidents: new FeatureSet({ features: [...] }). GeoBlazor types Incidents as INetworkInput, which
// FeatureSet implements, so the graphics go into a FeatureSet the same way.
var fireIncident = new Graphic(new Point(x: -122.4079, y: 37.78356),
    attributes: new AttributesDictionary(new Dictionary<string, object?>
    {
        ["Name"] = "Fire Incident 1",
        ["Attr_TravelTime"] = 4
    }));

var crimeIncident = new Graphic(new Point(x: -122.404, y: 37.782),
    attributes: new AttributesDictionary(new Dictionary<string, object?>
    {
        ["Name"] = "Crime Incident 45",
        ["Attr_TravelTime"] = 5
    }));

var closestFacilityParameters = new ClosestFacilityParameters
{
    Incidents = new FeatureSet(Features: [fireIncident, crimeIncident])
};
```
