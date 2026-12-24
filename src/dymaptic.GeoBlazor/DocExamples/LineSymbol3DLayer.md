## Line width in points

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbol3DLayer#property:Size#1 hash: 1aab1394cc7b5e68 -->

```csharp
// A bare number is a width in points.
var symbolLayer = new LineSymbol3DLayer { Size = 4 };
```

## Dashed line pattern

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbol3DLayer#property:Pattern#1 hash: 2265bf748c00666e -->

```csharp
// The line layer keeps the width and the color; the pattern object carries the dash style.
var symbolLayer = new LineSymbol3DLayer
{
    Size = 2,
    Material = new Symbol3DMaterial { Color = new MapColor("black") },
    Pattern = new LineStylePattern3D { Style = LineStyle.Dash }
};
```

## Line width in pixels

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbol3DLayer#property:Size#2 hash: 36a86ef64565e732 -->

```csharp
// A string carries its unit, so "2px" is measured in pixels rather than points.
var symbolLayer = new LineSymbol3DLayer { Size = "2px" };
```

## Line layer inside a line symbol

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbol3DLayer#class:LineSymbol3DLayer#1 hash: 75707c27c0d42004 -->

```razor
<GraphicsLayer>
    <Graphic>
        @* ArcGIS builds a line-3d symbol object; GeoBlazor nests the same parts as components. The pattern
           dashes the line and the marker puts an arrowhead at its end. *@
        <LineSymbol3D>
            <LineSymbol3DLayer Size="@(new Dimension(2))"
                               Cap="LineCap.Round"
                               Join="Join.Round">
                <Symbol3DMaterial Color="@(new MapColor("black"))" />
                <LineStylePattern3D Style="LineStyle.Dash" />
                <LineStyleMarker3D Style="LineMarkerStyle.Arrow"
                                   Placement="LineMarkerPlacement.End"
                                   Color="@(new MapColor("red"))" />
            </LineSymbol3DLayer>
        </LineSymbol3D>
    </Graphic>
</GraphicsLayer>
```

## Arrowheads at the end of the line

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbol3DLayer#property:Marker#1 hash: c9edb8c24f05192a -->

```csharp
// The marker carries its own color, so a black line can end in red arrows.
var symbolLayer = new LineSymbol3DLayer
{
    Material = new Symbol3DMaterial { Color = new MapColor("black") },
    Marker = new LineStyleMarker3D
    {
        Style = LineMarkerStyle.Arrow,
        Placement = LineMarkerPlacement.End,
        Color = new MapColor("red")
    }
};
```

## Line width in points as a string

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbol3DLayer#property:Size#3 hash: dfc003fccd8516e5 -->

```csharp
// "4pt" and a bare 4 mean the same thing; the suffix is optional for points.
var symbolLayer = new LineSymbol3DLayer { Size = "4pt" };
```
