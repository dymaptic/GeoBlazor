## Query places within an extent

<!-- key: dymaptic.GeoBlazor.Model.PlacesQueryParameters#property:Extent#1 hash: 209c78b306c6bc79 -->

```csharp
// ArcGIS: places.queryPlacesWithinExtent(params). GeoBlazor has no places query module yet, so the example
// stops at building the parameters record that call takes.
var extent = new Extent(xmax: 18, xmin: 17.75, ymax: 59.7, ymin: 59.55,
    spatialReference: new SpatialReference(wkid: 4326));

var placesQueryParameters = new PlacesQueryParameters(ApiKey: "YOUR_API_KEY", Icon: null, Url: null)
{
    CategoryIds = ["4d4b7105d754a06377d81259"], // Landmarks and Outdoors
    Extent = extent,
    Offset = 2,
    SearchText = "Värma"
};
```

## Query places near a point

<!-- key: dymaptic.GeoBlazor.Model.PlacesQueryParameters#property:Point#1 hash: 879d9d8e375851fa -->

```csharp
// ArcGIS: places.queryPlacesNearPoint(params). GeoBlazor takes the same record; Radius is in meters.
var placesQueryParameters = new PlacesQueryParameters(ApiKey: "YOUR_API_KEY", Icon: null, Url: null)
{
    CategoryIds = ["63be6904847c3692a84b9b4c"], // Bathroom Contractor
    Radius = 10000, // 10,000 meters
    Point = new Point(longitude: 17.81840, latitude: 59.42145),
    SearchText = "Bygg",
    PageSize = 11
};
```
