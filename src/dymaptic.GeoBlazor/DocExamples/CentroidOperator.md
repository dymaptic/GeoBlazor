## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.CentroidOperator#parameter:Execute.Geometry#1 hash: 12bf7f8789fe5bee -->

```csharp
// ArcGIS: centroidOperator.execute(polygon). GeoBlazor: inject CentroidOperator, then await Execute.
Point? centroid = await CentroidOperator.Execute(polygon);

Console.WriteLine($"x: {centroid?.X}, y: {centroid?.Y}");
```
