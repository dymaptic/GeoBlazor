## Array profile variable

<!-- key: dymaptic.GeoBlazor.Model.ArrayVariable#class:ArrayVariable#1 hash: c5b81787b429e5c9 -->

```csharp
// ArcGIS: { name: "$checkpoints", type: "array", elementType: { type: "feature" } }.
// GeoBlazor: ArrayVariable carries the element type, SimpleVariable names the type of each element,
// and Profile takes the variable list. The variable's "$checkpoints" name has no C# property.
var profile = new Profile
{
    Variables =
    [
        new ArrayVariable(new SimpleVariable(VariableType.Feature))
    ]
};
```
