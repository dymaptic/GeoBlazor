## Solve a route between two stops

<!-- key: dymaptic.GeoBlazor.Components.Logic.RouteService#parameter:Solve.RequestOptions#1 hash: 84deb46855c60efa -->

```csharp
const string routeUrl =
    "https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World";

// ArcGIS passes a Collection of Stop objects. GeoBlazor takes the stops as features of a FeatureSet.
var stops = new FeatureSet(Features:
[
    new Graphic(geometry: new Point(x: -117.59275, y: 34.06200)),
    new Graphic(geometry: new Point(x: -117.19570, y: 34.05609))
]);

var routeParameters = new RouteParameters
{
    ApiKey = "YOUR_API_KEY",
    FeatureSetStops = stops
};

RouteSolveResult routeSolveResult = await routeService.Solve(routeUrl, routeParameters);

// The first route result holds the solved route.
RouteResult? routeResult = routeSolveResult.RouteResults?.FirstOrDefault();
```
