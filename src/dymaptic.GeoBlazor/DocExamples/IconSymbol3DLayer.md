## Icon size in points

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Size#1 hash: 0b89025597fd0476 -->

```csharp
// A bare number is a size in points, which is the unit ArcGIS uses when no unit is written.
var symbolLayer = new IconSymbol3DLayer { Size = 14 };
```

## Icon size in pixels

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Size#2 hash: 18816bc10c92d1fb -->

```csharp
// A string carries its unit, so "20px" is measured in pixels. Dimension reads the suffix.
var symbolLayer = new IconSymbol3DLayer { Size = "20px" };
```

## Icon resource from a primitive

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Resource#1 hash: 1b0e6054a568a129 -->

```csharp
// A primitive shape stands in for an image; the alternatives are Circle, Square, Cross and X.
var symbolLayer = new IconSymbol3DLayer
{
    Resource = new IconSymbol3DLayerResource { Primitive = Primitive.Triangle }
};
```

## Anchor position below the point

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:AnchorPosition#1 hash: 247f0c0f7f550828 -->

```csharp
// With Anchor.Relative the position is read from the icon's own top-left corner, so x 0, y 0.5 hangs
// the icon from its left edge at the middle of its height. ArcGIS notes this lands like Anchor.Bottom.
var symbolLayer = new IconSymbol3DLayer
{
    Anchor = Anchor.Relative,
    AnchorPosition = new Symbol3DAnchorPosition2D { X = 0, Y = 0.5 }
};
```

## Material color as RGBA values

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Material#3 hash: 2bc3a34d928b3bc4 -->

```csharp
// The same four numbers as the ArcGIS array: red, green and blue from 0 to 255, alpha from 0 to 1.
var symbolLayer = new IconSymbol3DLayer
{
    Material = new Symbol3DMaterial { Color = new MapColor(51, 204, 51, 0.3) }
};
```

## Icon outline

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Outline#1 hash: 3d2da4e599f784b2 -->

```csharp
// The width is a number in points. ArcGIS writes it in CSS units, so the "0.5px" of the original sample
// becomes a plain number here.
var symbolLayer = new IconSymbol3DLayer
{
    Outline = new Symbol3DIconOutline { Color = new MapColor("blue"), Size = 0.5 }
};
```

## Icon size in points as a string

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Size#3 hash: 42580a7f7d619a4d -->

```csharp
// "14pt" and a bare 14 mean the same thing; the suffix is optional for points.
var symbolLayer = new IconSymbol3DLayer { Size = "14pt" };
```

## Material color as a hex value

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Material#2 hash: 4c6c93bb67eff6b5 -->

```csharp
// MapColor takes a hex string, a common color name, or the numeric RGBA values.
var symbolLayer = new IconSymbol3DLayer
{
    Material = new Symbol3DMaterial { Color = new MapColor("#33cc33") }
};
```

## Anchor position outside the icon

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:AnchorPosition#2 hash: 9387824f40d4ee86 -->

```csharp
// A relative anchor position may sit outside the icon: x 1.5 clears its right edge by half its width.
var symbolLayer = new IconSymbol3DLayer
{
    Anchor = Anchor.Relative,
    AnchorPosition = new Symbol3DAnchorPosition2D { X = 1.5, Y = 1 }
};
```

## Icon rotation angle

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#property:Angle#1 hash: cc3fad209a05870e -->

```csharp
// The rotation is in degrees.
var symbolLayer = new IconSymbol3DLayer { Angle = 45 };
```

## Icon layer inside a point symbol

<!-- key: dymaptic.GeoBlazor.Components.Symbols.IconSymbol3DLayer#class:IconSymbol3DLayer#1 hash: dda6ec88dd4e088e -->

```razor
<GraphicsLayer>
    <Graphic>
        @* ArcGIS builds a point-3d symbol object; GeoBlazor nests the same parts as components. Each symbol
           layer draws one part of the point, and the icon layer is the only one here. *@
        <PointSymbol3D>
            <IconSymbol3DLayer Angle="90" Size="@(new Dimension(8))">
                <IconSymbol3DLayerResource Primitive="Primitive.Circle" />
                <Symbol3DMaterial Color="@(new MapColor("red"))" />
            </IconSymbol3DLayer>
        </PointSymbol3D>
    </Graphic>
</GraphicsLayer>
```
