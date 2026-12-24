## Emissive material

<!-- key: dymaptic.GeoBlazor.Components.Symbols.Symbol3DEmissive#class:Symbol3DEmissive#1 hash: 5f8296aa0dea74ba -->

```razor
@* An emissive material takes its glow from the symbol color at half strength. *@
<PolygonSymbol3D>
    <ExtrudeSymbol3DLayer Size="100000">
        <Symbol3DMaterial Color="@(new MapColor("red"))">
            <Symbol3DEmissive Source="Color" Strength="0.5" />
        </Symbol3DMaterial>
    </ExtrudeSymbol3DLayer>
</PolygonSymbol3D>
```
