## Extruded 3D polygon

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PolygonSymbol3D#class:PolygonSymbol3D#1 hash: 6f5d6110aa8eee71 -->

```razor
@* The extrude layer's size is the extrusion height in meters. *@
<PolygonSymbol3D>
    <ExtrudeSymbol3DLayer Size="1000">
        <Symbol3DMaterial Color="@(new MapColor("blue"))" />
    </ExtrudeSymbol3DLayer>
</PolygonSymbol3D>
```
