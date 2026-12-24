## Object symbol from a cylinder primitive

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#class:ObjectSymbol3DLayer#1 hash: 47fa8f056287ae03 -->

```razor
@* ArcGIS builds a PointSymbol3D with a symbolLayers array; GeoBlazor nests the layer in markup. *@
<PointSymbol3D>
    @* Width and depth are the object's diameters east-to-west and north-to-south, in meters. *@
    <ObjectSymbol3DLayer Width="5" Height="20" Depth="15">
        <ObjectSymbol3DLayerResource Primitive="ObjectSymbol3DLayerPrimitiveType.Cylinder" />
        <Symbol3DMaterial Color="@(new MapColor("red"))" />
    </ObjectSymbol3DLayer>
</PointSymbol3D>
```

## Object symbol from a glTF model

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#class:ObjectSymbol3DLayer#2 hash: 25d8ac9aeae9e9e6 -->

```razor
<PointSymbol3D>
    <ObjectSymbol3DLayer Height="3">
        @* The glTF file is the layer's resource, and the material colors the model. *@
        <ObjectSymbol3DLayerResource Href="../3d-assets/model.gltf" />
        <Symbol3DMaterial Color="@(new MapColor("red"))" />
    </ObjectSymbol3DLayer>
</PointSymbol3D>
```

## Heading

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Heading#1 hash: 02a01375d87f37cd -->

```razor
@* Heading of the symbol in degrees. *@
<ObjectSymbol3DLayer Heading="180" />
```

## Depth

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Depth#1 hash: 15e15bc0d97cd7a5 -->

```razor
@* Depth of the symbol in meters. *@
<ObjectSymbol3DLayer Depth="5000" />
```

## Roll

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Roll#1 hash: 1fae44a5b8ca6452 -->

```razor
@* Roll of the symbol in degrees. *@
<ObjectSymbol3DLayer Roll="90" />
```

## Emissive material from its color

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Material#5 hash: 2ce1475cf96c23f8 -->

```razor
@* ArcGIS passes material: { color, emissive: { strength, source } }; GeoBlazor nests both as children. *@
<ObjectSymbol3DLayer>
    <Symbol3DMaterial Color="@(new MapColor("#00E9FF"))">
        <Symbol3DEmissive Strength="1" Source="Symbol3DEmissiveSource.Color" />
    </Symbol3DMaterial>
</ObjectSymbol3DLayer>
```

## Emissive material from a texture

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Material#6 hash: da2fe2639bcd9355 -->

```razor
@* Source "emissive" takes the glow from a glTF model's emissive texture instead of its base color. *@
<ObjectSymbol3DLayer>
    <Symbol3DMaterial>
        <Symbol3DEmissive Strength="1" Source="Symbol3DEmissiveSource.Emissive" />
    </Symbol3DMaterial>
</ObjectSymbol3DLayer>
```

## Tilt

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Tilt#1 hash: 5e2dd8e636495808 -->

```razor
@* Tilt of the symbol in degrees. *@
<ObjectSymbol3DLayer Tilt="45" />
```

## Anchor position outside the bounding box

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:AnchorPosition#2 hash: 9f7f43b6c86ce8d8 -->

```razor
@* The relative anchor can sit outside the symbol's bounding box. *@
<ObjectSymbol3DLayer Anchor="ObjectSymbol3DLayerAnchor.Relative">
    <Symbol3DAnchorPosition3D X="1.5" Y="1" Z="0" />
</ObjectSymbol3DLayer>
```

## Anchor position equivalent to a bottom anchor

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:AnchorPosition#1 hash: e9a2f96b8dac76ff -->

```razor
@* Offsetting the origin by half the symbol's depth is the same as anchor: "bottom". *@
<ObjectSymbol3DLayer Anchor="ObjectSymbol3DLayerAnchor.Relative">
    <Symbol3DAnchorPosition3D X="0" Y="0" Z="-0.5" />
</ObjectSymbol3DLayer>
```

## Width

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Width#1 hash: bebdf858281af710 -->

```razor
@* Width of the symbol in meters. *@
<ObjectSymbol3DLayer Width="5000" />
```

## Height

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ObjectSymbol3DLayer#property:Height#1 hash: e348ab5edca63b37 -->

```razor
@* Height of the symbol in meters. *@
<ObjectSymbol3DLayer Height="1000" />
```
