## Size stops in points

<!-- key: dymaptic.GeoBlazor.Components.SizeStop#property:Size#1 hash: aa2c1e0a8ea01eff -->

```csharp
// Size defined in points. A Dimension is implied from the number, so 4 reads as 4pt.
var sizeVariable = new SizeVariable
{
    Field = "POPULATION",
    Stops =
    [
        new SizeStop(value: 5000, size: 4),
        new SizeStop(value: 1000000, size: 80)
    ]
};

var renderer = new SimpleRenderer();
renderer.VisualVariables = [sizeVariable];
```

## Size stops in pixels

<!-- key: dymaptic.GeoBlazor.Components.SizeStop#property:Size#2 hash: eb5e4c8a983a4276 -->

```csharp
// Size defined in pixels: the px suffix on the string makes a pixel Dimension instead of points.
var sizeVariable = new SizeVariable
{
    Field = "POPULATION",
    Stops =
    [
        new SizeStop(value: 5000, size: "6px"),
        new SizeStop(value: 1000000, size: "120px")
    ]
};

var renderer = new SimpleRenderer();
renderer.VisualVariables = [sizeVariable];
```
