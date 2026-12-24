## Rotation visual variable

<!-- key: dymaptic.GeoBlazor.Components.RotationVariable#class:RotationVariable#1 hash: 24e9d4df6dac678b -->

```csharp
// ArcGIS: { type: "rotation", field: "heading", rotationType: "geographic" }.
var rotationVisualVariable = new RotationVariable(
    field: "heading",
    rotationType: RotationType.Geographic);

await renderer.AddToVisualVariables(rotationVisualVariable);
```
