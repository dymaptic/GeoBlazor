## Total drive time from the solved route

<!-- key: dymaptic.GeoBlazor.Model.DirectionsFeatureSet#class:DirectionsFeatureSet#1 hash: 9d95be83d73c77b2 -->

```csharp
// ArcGIS: route.solve(url, routeParameters), then routeResults[0].directions.totalTime.
// GeoBlazor: RouteService.Solve returns the same results, with the directions on each RouteResult.
RouteSolveResult result = await routeService.Solve(
    "https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World",
    routeParameters);

DirectionsFeatureSet? directions = result.RouteResults?[0].Directions;

Console.WriteLine($"The total drive time is: {directions?.TotalTime}");
```
