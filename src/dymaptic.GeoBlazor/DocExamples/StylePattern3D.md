## Style pattern on a 3D outline

<!-- key: dymaptic.GeoBlazor.Components.StylePattern3D#class:StylePattern3D#1 hash: 46d0b1a6beed8d9c -->

```csharp
// ArcGIS: material.pattern autocasts to new StylePattern3D(). GeoBlazor keeps the pattern as its own
// object, and a 3D symbol layer's outline takes it through the Pattern property.
var pattern = new StylePattern3D { Style = FillStyle.Cross };

var outline = new Symbol3DOutline(
    color: new MapColor("red"),
    pattern: pattern);
```
