## 3D line from a path layer

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbol3D#class:LineSymbol3D#1 hash: ec8d4781c64ca8fa -->

```razor
@* A path symbol layer draws the line as a tube; width is in meters. *@
<LineSymbol3D>
    <PathSymbol3DLayer Profile="Circle" Width="10">
        <Symbol3DMaterial Color="@(new MapColor(128, 128, 128))" />
    </PathSymbol3DLayer>
</LineSymbol3D>
```
