## Stop arrival and departure times

<!-- key: dymaptic.GeoBlazor.Model.Stop#class:Stop#1 hash: f19e5d87246a5633 -->

```csharp
// ArcGIS: for (const stop of routeLayer.stops), reading arriveTime and departTime after solve().
// GeoBlazor: GetStops returns the same list with those times filled in.
IReadOnlyList<Stop>? stops = await routeLayer.GetStops();

foreach (Stop stop in stops ?? [])
{
    Console.WriteLine($"Stop:           {stop.LocationType} at {stop.Name}");
    Console.WriteLine($"Arrival Time:   {stop.ArriveTime}");
    Console.WriteLine($"Departure Time: {stop.DepartTime}");
}
```
