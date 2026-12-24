## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.SimplifyOGCOperator#parameter:Execute.Geometry#1 hash: 4cc5951b3b16d17c -->

```csharp
// ArcGIS: simplifyOGCOperator.execute(polyline). GeoBlazor: inject SimplifyOGCOperator, then await Execute.
IGeometryWithoutMeshUnion? simplified = await SimplifyOGCOperator.Execute(polyline);

// The result is OGC simple.
bool? isSimple = await SimplifyOGCOperator.IsSimple(simplified!);
```

## IsSimple

<!-- key: dymaptic.GeoBlazor.Components.Operators.SimplifyOGCOperator#parameter:IsSimple.Geometry#1 hash: 7f458a00d79410a6 -->

```csharp
// True when the geometry is OGC simple.
bool? simple = await SimplifyOGCOperator.IsSimple(polyline);
```
