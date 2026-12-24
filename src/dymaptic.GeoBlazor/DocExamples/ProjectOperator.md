## Execute

<!-- key: dymaptic.GeoBlazor.Components.Operators.ProjectOperator#parameter:Execute.Options#1 hash: 1e7d38ad1feddf5b -->

```csharp
// ArcGIS loads the module first. GeoBlazor's Execute initializes the operator itself.
SpatialReference outSpatialReference = new(wkid: 53008); // Sphere_Sinusoidal

IGeometryWithoutMeshUnion? projected = await ProjectOperator.Execute(polygon, outSpatialReference);
```
