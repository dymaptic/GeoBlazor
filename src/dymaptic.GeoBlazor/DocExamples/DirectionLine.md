## Print the distance and time of each direction line

<!-- key: dymaptic.GeoBlazor.Model.DirectionLine#class:DirectionLine#1 hash: 19484e82fb0f565b -->

```csharp
// ArcGIS: for (const directionLine of routeLayer.directionLines). GeoBlazor reads the same lines from the
// RouteLayer.Solve result, where Distance is in meters and Duration is in minutes.
RouteLayerSolveResult? solveResult = await routeLayer.Solve();

foreach (DirectionLine directionLine in solveResult?.DirectionLines ?? [])
{
    Console.WriteLine(
        $"Drive {directionLine.Distance:N0} meters for {directionLine.Duration:N1} minutes.");
}
```
