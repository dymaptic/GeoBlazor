## Find the slices by area

<!-- key: dymaptic.GeoBlazor.Components.Operators.PolygonSlicerOperator#parameter:FindSlicesByArea.Options#1 hash: 4b154ef467644630 -->

```csharp
// ArcGIS: polygonSlicerOperator.findSlicesByArea(polygon, 3, 0). GeoBlazor: inject PolygonSlicerOperator.
double[]? slicePositions = await PolygonSlicerOperator.FindSlicesByArea(polygon, partCount: 3, remainingArea: 0);
```

## Slice into equal areas

<!-- key: dymaptic.GeoBlazor.Components.Operators.PolygonSlicerOperator#parameter:RecursiveSliceEqualArea.Options#1 hash: 8226fb8d4f8e1e72 -->

```csharp
Polygon[]? slicedPolygons = await PolygonSlicerOperator.RecursiveSliceEqualArea(polygon, partCount: 3);
```

## Slice into strips

<!-- key: dymaptic.GeoBlazor.Components.Operators.PolygonSlicerOperator#parameter:SliceIntoStrips.Options#1 hash: d4e385a3d4bb0caa -->

```csharp
Polygon[]? slicedPolygons = await PolygonSlicerOperator.SliceIntoStrips(polygon, ySlices: [100, 200, 300]);
```
