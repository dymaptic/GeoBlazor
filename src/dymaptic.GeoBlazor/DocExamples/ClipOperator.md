## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.ClipOperator#parameter:Execute.Extent#1 hash: 5ea6689921f0a87e -->

```csharp
// ArcGIS: clipOperator.execute(polygon, view.extent). GeoBlazor reads the view's extent asynchronously.
Extent? viewExtent = await view.GetExtent();

IGeometryWithoutMeshUnion? clipped = await ClipOperator.Execute(polygon, viewExtent!);
```
