## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.SimplifyOperator#parameter:Execute.Geometry#1 hash: 6c2e625657074b4f -->

```csharp
// ArcGIS: simplifyOperator.execute(polyline). GeoBlazor: inject SimplifyOperator, then await Execute.
IGeometryWithoutMeshUnion? simplified = await SimplifyOperator.Execute(polyline);

bool? isSimple = await SimplifyOperator.IsSimple(simplified!);
```

## IsSimple

<!-- key: dymaptic.GeoBlazor.Components.Operators.SimplifyOperator#parameter:IsSimple.Geometry#1 hash: 4ccafd1fceddb020 -->

```csharp
// True when the geometry is simple.
bool? simple = await SimplifyOperator.IsSimple(polyline);
```
