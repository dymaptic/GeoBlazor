## Extrude a polygon by height

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#class:ExtrudeSymbol3DLayer#1 hash: 3a0a2f4087e7acc7 -->

```csharp
// ArcGIS autocasts { type: "polygon-3d", symbolLayers: [{ type: "extrude", … }] }.
// GeoBlazor constructs the same symbol out of typed components.
var symbol = new PolygonSymbol3D(
    symbolLayers:
    [
        new ExtrudeSymbol3DLayer(
            size: 100000, // 100,000 meters of height
            material: new Symbol3DMaterial(color: new MapColor("red")))
    ]);

// A renderer carries the symbol onto the layer that draws the polygons.
var renderer = new SimpleRenderer(symbol: symbol);
```

## Material color by name

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:Material#1 hash: 909fbc8d6cfa221c -->

```csharp
// ArcGIS: symbolLayer.material = { color: "dodgerblue" }.
// A CSS color name, a hex string and an rgba array all reach the same MapColor.
var symbolLayer = new ExtrudeSymbol3DLayer(
    material: new Symbol3DMaterial(color: new MapColor("dodgerblue")));
```

## Material color by hex value

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:Material#2 hash: dbe8cfe2a96aaccc -->

```csharp
// ArcGIS: symbolLayer.material = { color: "#33cc33" }.
var symbolLayer = new ExtrudeSymbol3DLayer(
    material: new Symbol3DMaterial(color: new MapColor("#33cc33")));
```

## Material color by RGBA array

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:Material#3 hash: 46f7d6e1966b7897 -->

```csharp
// ArcGIS takes the color as [r, g, b, a] with a on a 0-1 scale; GeoBlazor's MapColor takes the same values.
var symbolLayer = new ExtrudeSymbol3DLayer(
    material: new Symbol3DMaterial(color: new MapColor(51, 204, 51, 0.3)));
```

## Material color by RGBA object

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:Material#4 hash: 873497a4a81aeaad -->

```csharp
// ArcGIS accepts { r, g, b, a } as well as the array form; GeoBlazor keeps the array form alone.
var symbolLayer = new ExtrudeSymbol3DLayer(
    material: new Symbol3DMaterial(color: new MapColor(51, 51, 204, 0.7)));
```

## Emissive material

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:Material#5 hash: 07717b5bfde4de0a -->

```csharp
// ArcGIS: material.emissive = { strength: 1, source: "color" }.
// An extrusion has no model behind it, so "color" is the source that makes it glow.
var symbolLayer = new ExtrudeSymbol3DLayer(
    material: new Symbol3DMaterial(
        color: new MapColor("#00E9FF"),
        emissive: new Symbol3DEmissive(strength: 1, source: Symbol3DEmissiveSource.Color)));
```

## Contour edges on the extrusion

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:Edges#1 hash: 6a36c3b435100bcb -->

```razor
@* ArcGIS builds the whole polygon-3d symbol as plain objects; in Razor the symbol layer, its material
   and its edges are child components. *@
<PolygonSymbol3D>
    <ExtrudeSymbol3DLayer>
        <Symbol3DMaterial Color="@(new MapColor(244, 247, 134))" />
        <SolidEdges3D Color="@(new MapColor(50, 50, 50, 0.5))" />
    </ExtrudeSymbol3DLayer>
</PolygonSymbol3D>
```

## Extrusion height

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:Size#1 hash: a5081f01ca2aa670 -->

```csharp
// ArcGIS: symbolLayer.size = 50000. The height is always in meters; a negative value extrudes downward.
var symbolLayer = new ExtrudeSymbol3DLayer(size: 50000);
```

## Turn off shadow casting

<!-- key: dymaptic.GeoBlazor.Components.Symbols.ExtrudeSymbol3DLayer#property:CastShadows#1 hash: 7476e3ebd101c5ab -->

```csharp
// ArcGIS: symbolLayer.castShadows = false. This wins over the scene view's own shadow setting.
var symbolLayer = new ExtrudeSymbol3DLayer(castShadows: false);
```
