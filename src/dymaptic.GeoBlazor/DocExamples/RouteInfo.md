## Route name, distance, and duration

<!-- key: dymaptic.GeoBlazor.Model.RouteInfo#class:RouteInfo#1 hash: 7fc17161a8c23c6d -->

```csharp
// ArcGIS: routeLayer.routeInfo, read after load(). GeoBlazor: the same property, or GetRouteInfo for a fresh read.
RouteInfo? routeInfo = await routeLayer.GetRouteInfo();

Console.WriteLine($"Route name:      {routeInfo?.Name}");
Console.WriteLine($"Start Time:      {routeInfo?.StartTime}");
Console.WriteLine($"End Time:        {routeInfo?.EndTime}");
Console.WriteLine($"Travel Time:     {routeInfo?.TotalDuration} minutes");
Console.WriteLine($"Travel Distance: {routeInfo?.TotalDistance} meters");
```
