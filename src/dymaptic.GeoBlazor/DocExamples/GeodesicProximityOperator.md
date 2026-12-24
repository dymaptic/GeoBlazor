## GetNearestCoordinate

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodesicProximityOperator#parameter:GetNearestCoordinate.Options#1 hash: acc01ff05813f3d1 -->

```csharp
// ArcGIS loads the module first. GeoBlazor's proximity calls initialize the operator themselves.
ProximityResult? result = await GeodesicProximityOperator.GetNearestCoordinate(polyline, point);
```

## GetNearestVertex

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodesicProximityOperator#parameter:GetNearestVertex.Options#1 hash: 55c1ab411d4419bd -->

```csharp
ProximityResult? result = await GeodesicProximityOperator.GetNearestVertex(polyline, point);
```

## GetNearestVertices

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodesicProximityOperator#parameter:GetNearestVertices.Options#1 hash: 1a247ab8ac319275 -->

```csharp
ProximityResult[]? results = await GeodesicProximityOperator.GetNearestVertices(polyline, point,
    searchRadius: 100, maxVertexCountToReturn: 5);
```
