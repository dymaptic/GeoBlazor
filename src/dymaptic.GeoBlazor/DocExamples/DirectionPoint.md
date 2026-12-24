## Print the driving directions

<!-- key: dymaptic.GeoBlazor.Model.DirectionPoint#class:DirectionPoint#1 hash: ab5f2cb3259f640e -->

```csharp
// ArcGIS: for (const directionPoint of routeLayer.directionPoints). GeoBlazor: GetDirectionPoints returns the
// same list, in route order.
IReadOnlyList<DirectionPoint>? directionPoints = await routeLayer.GetDirectionPoints();

foreach (DirectionPoint directionPoint in directionPoints ?? [])
{
    Console.WriteLine($"{directionPoint.ArrivalTime}: {directionPoint.DisplayText}");
}
```
