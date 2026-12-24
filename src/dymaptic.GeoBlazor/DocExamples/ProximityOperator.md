## GetNearestCoordinate

<!-- key: dymaptic.GeoBlazor.Components.Operators.ProximityOperator#parameter:GetNearestCoordinate.Options#1 hash: 732edc85bbf67203 -->

```csharp
// ArcGIS: proximityOperator.getNearestCoordinate(polygon, point). GeoBlazor awaits the same lookup.
ProximityResult? proximityResult = await ProximityOperator.GetNearestCoordinate(polygon, point);
```

## GetNearestVertex

<!-- key: dymaptic.GeoBlazor.Components.Operators.ProximityOperator#parameter:GetNearestVertex.Options#1 hash: a4d790d18a336415 -->

```csharp
ProximityResult? proximityResult = await ProximityOperator.GetNearestVertex(polygon, point);
```

## GetNearestVertices

<!-- key: dymaptic.GeoBlazor.Components.Operators.ProximityOperator#parameter:GetNearestVertices.Options#1 hash: e1044626e454f322 -->

```csharp
ProximityResult[]? proximityResults = await ProximityOperator.GetNearestVertices(polygon, point,
    searchRadius: 100, maxVertexCountToReturn: 5);
```
