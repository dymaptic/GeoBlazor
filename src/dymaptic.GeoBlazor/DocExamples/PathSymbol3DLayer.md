## Strip and pipe path symbols

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PathSymbol3DLayer#class:PathSymbol3DLayer#1 hash: 083009d6404827e7 -->

```razor
@* ArcGIS builds a line-3d symbol as an object literal; GeoBlazor renders the same parts as components. *@

@* Strip style: a rectangular profile. *@
<LineSymbol3D>
    <PathSymbol3DLayer Profile="PathSymbol3DLayerProfile.Quad"
                       Width="20"
                       Height="5"
                       Cap="PathSymbol3DLayerCap.Square"
                       ProfileRotation="ProfileRotation.Heading">
        <Symbol3DMaterial Color="@(new MapColor("#ff7380"))" />
    </PathSymbol3DLayer>
</LineSymbol3D>

@* Pipe style: a circular profile, where the width also sets the height. *@
<LineSymbol3D>
    <PathSymbol3DLayer Profile="PathSymbol3DLayerProfile.Circle"
                       Width="20"
                       Cap="PathSymbol3DLayerCap.Round">
        <Symbol3DMaterial Color="@(new MapColor("#ff7380"))" />
    </PathSymbol3DLayer>
</LineSymbol3D>
```

## Wall style height

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PathSymbol3DLayer#property:Height#1 hash: 3e1a8f8e62ffd477 -->

```razor
@* A narrow, tall rectangular profile reads as a wall along the line. *@
<LineSymbol3D>
    <PathSymbol3DLayer Profile="PathSymbol3DLayerProfile.Quad" Width="1" Height="20">
        <Symbol3DMaterial Color="@(new MapColor("#a382cc"))" />
    </PathSymbol3DLayer>
</LineSymbol3D>
```

## Wall style width

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PathSymbol3DLayer#property:Width#1 hash: 6d3b466433ca875c -->

```razor
@* A wide, flat rectangular profile reads as a strip along the line. *@
<LineSymbol3D>
    <PathSymbol3DLayer Profile="PathSymbol3DLayerProfile.Quad" Width="20" Height="1">
        <Symbol3DMaterial Color="@(new MapColor("#a382cc"))" />
    </PathSymbol3DLayer>
</LineSymbol3D>
```

## Square profile

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PathSymbol3DLayer#property:Width#2 hash: 915dba95445e5970 -->

```razor
@* With a quad profile, the width alone also sets the height to the same value. *@
<LineSymbol3D>
    <PathSymbol3DLayer Profile="PathSymbol3DLayerProfile.Quad" Width="20">
        <Symbol3DMaterial Color="@(new MapColor("#a382cc"))" />
    </PathSymbol3DLayer>
</LineSymbol3D>
```

## Pipe profile height

<!-- key: dymaptic.GeoBlazor.Components.Symbols.PathSymbol3DLayer#property:Height#2 hash: c2cb434bf47a6ed5 -->

```razor
@* With a circular profile, the height also sets the width to the same value. *@
<LineSymbol3D>
    <PathSymbol3DLayer Profile="PathSymbol3DLayerProfile.Circle" Height="20">
        <Symbol3DMaterial Color="@(new MapColor("#a382cc"))" />
    </PathSymbol3DLayer>
</LineSymbol3D>
```
