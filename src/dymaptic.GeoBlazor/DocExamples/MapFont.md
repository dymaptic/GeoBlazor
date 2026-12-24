## Text symbol font

<!-- key: dymaptic.GeoBlazor.Components.MapFont#class:MapFont#1 hash: f5ce7920e9191b84 -->

```razor
@* ArcGIS autocasts the font inside the text symbol; GeoBlazor nests it as a component. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <GraphicsLayer>
            <Graphic>
                <Point Longitude="-118.805" Latitude="34.027" />
                <TextSymbol Text="You are here"
                            Color="@(new MapColor("white"))"
                            HaloColor="@(new MapColor("black"))"
                            HaloSize="@(new Dimension("1px"))"
                            Xoffset="@(new Dimension(3))"
                            Yoffset="@(new Dimension(3))">
                    <MapFont Size="@(new Dimension(12))" Family="Josefin Slab" Weight="FontWeight.Bold" />
                </TextSymbol>
            </Graphic>
        </GraphicsLayer>
    </Map>
</MapView>
```

## Font family

<!-- key: dymaptic.GeoBlazor.Components.MapFont#property:Family#1 hash: 1b3365f933eb5c33 -->

```csharp
// ArcGIS: font: { family: "Merriweather", size: 12, style: "italic", weight: "bold" }.
var font = new MapFont(
    family: "Merriweather",
    size: new Dimension(12),
    style: FontStyle.Italic,
    weight: FontWeight.Bold);

var textSymbol = new TextSymbol(text: "Science of Where", font: font);
```

## Font size in points

<!-- key: dymaptic.GeoBlazor.Components.MapFont#property:Size#1 hash: cea8130c68e6fc03 -->

```csharp
// A bare number is points, as it is in ArcGIS.
await font.SetSize(new Dimension(14));
```

## Font size in pixels

<!-- key: dymaptic.GeoBlazor.Components.MapFont#property:Size#2 hash: 71670c6ffac068b8 -->

```csharp
// A string keeps its unit, so "20px" stays pixels.
await font.SetSize(new Dimension("20px"));
```

## Font size with an explicit point unit

<!-- key: dymaptic.GeoBlazor.Components.MapFont#property:Size#3 hash: 67804c8d43dddd02 -->

```csharp
// "14pt" is the same size as the bare 14, spelled out.
await font.SetSize(new Dimension("14pt"));
```
