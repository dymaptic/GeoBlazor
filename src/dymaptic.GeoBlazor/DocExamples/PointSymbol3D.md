## 3D point from an object layer

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PointSymbol3D#class:PointSymbol3D#1 hash: dc4ab0ab76db3b5b -->

```razor
@* Width and depth are east-west and north-south diameters in meters; height is in meters. *@
<PointSymbol3D>
    <ObjectSymbol3DLayer Width="5" Height="10" Depth="15"
                         Resource="@(new ObjectSymbol3DLayerResource(primitive: ObjectSymbol3DLayerPrimitiveType.Cube))">
        <Symbol3DMaterial Color="@(new MapColor("red"))" />
    </ObjectSymbol3DLayer>
</PointSymbol3D>
```

## Callout line

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PointSymbol3D#property:Callout#1 hash: d5db98b8229ea085 -->

```razor
@* The callout draws a line from the point symbol back to the feature. *@
<PointSymbol3D>
    <ObjectSymbol3DLayer Width="5" Height="10" Depth="15"
                         Resource="@(new ObjectSymbol3DLayerResource(primitive: ObjectSymbol3DLayerPrimitiveType.Cube))" />
    <LineCallout3D Size="1.5" Color="@(new MapColor(150, 150, 150))">
        <LineCallout3DBorder Color="@(new MapColor(50, 50, 50))" />
    </LineCallout3D>
</PointSymbol3D>
```

## Vertical offset

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PointSymbol3D#property:VerticalOffset#1 hash: 1fd3fb60555c6dda -->

```razor
@* screenLength is in pixels; the world lengths clamp the offset as the scene zooms. *@
<PointSymbol3D VerticalOffset="@(new Symbol3DVerticalOffset(screenLength: 40, maxWorldLength: 100, minWorldLength: 20))">
    <ObjectSymbol3DLayer Width="5" Height="10" Depth="15"
                         Resource="@(new ObjectSymbol3DLayerResource(primitive: ObjectSymbol3DLayerPrimitiveType.Cube))" />
</PointSymbol3D>
```
