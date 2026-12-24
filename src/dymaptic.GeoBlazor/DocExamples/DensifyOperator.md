## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.DensifyOperator#parameter:Execute.Options#1 hash: f7b44dc059e0ada3 -->

```csharp
// ArcGIS: densifyOperator.execute(polyline, 100). GeoBlazor: inject DensifyOperator, then await Execute.
IGeometryWithoutMeshUnion? densified = await DensifyOperator.Execute(polyline, maxSegmentLength: 100);
```

## Curved segments

<!-- key: dymaptic.GeoBlazor.Components.Operators.DensifyOperator#parameter:Execute.Options#2 hash: 2151197b03fcc287 -->

```csharp
// A max segment length of 0 densifies by angle instead, so every curved segment is replaced by lines.
if (polyline.CurvePaths is not null)
{
    IGeometryWithoutMeshUnion? densified = await DensifyOperator.Execute(polyline, 0,
        new DensifyOperatorOptions(MaxAngleInDegrees: 1));
}
```
