## Angle and alignment

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:Angle#1 hash: 13c514b816c29320 -->

```razor
@* Halo size and font size are in points. *@
<TextSymbol Angle="90"
            Color="@(new MapColor("green"))"
            HaloColor="@(new MapColor("black"))"
            HaloSize="1"
            HorizontalAlignment="Right"
            VerticalAlignment="Bottom">
    <MapFont Family="Just Another Hand" Size="12" />
</TextSymbol>
```

## Halo color as a CSS name

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:HaloColor#1 hash: 435d7afaa661e325 -->

```razor
<TextSymbol Text="hello world" HaloColor="@(new MapColor("dodgerblue"))" />
```

## Halo color as a hex string

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:HaloColor#2 hash: 69df9184b02ecc9a -->

```razor
<TextSymbol Text="hello world" HaloColor="@(new MapColor("#33cc33"))" />
```

## Halo color as RGBA values

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:HaloColor#3 hash: b7b7bbcb28917630 -->

```razor
<TextSymbol Text="hello world" HaloColor="@(new MapColor(51, 204, 51, 0.3))" />
```

## Halo color from separate values

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:HaloColor#4 hash: 8f68fd3af530a941 -->

```razor
@* ArcGIS takes an object with r, g, b and a. GeoBlazor takes the same numbers in order. *@
<TextSymbol Text="hello world" HaloColor="@(new MapColor(51, 51, 204, 0.7))" />
```

## Halo size in points

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:HaloSize#1 hash: 379e2fe4f1c66f0a -->

```razor
<TextSymbol Text="hello world" HaloColor="@(new MapColor("black"))" HaloSize="1" />
```

## Halo size in pixels

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:HaloSize#2 hash: c4f6e6326f6269a6 -->

```razor
@* A halo size without a unit is points, so 2px is 1.5pt. *@
<TextSymbol Text="hello world" HaloColor="@(new MapColor("black"))" HaloSize="1.5" />
```

## Halo size in points as a value

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:HaloSize#3 hash: 5f97e70e10e3208d -->

```razor
<TextSymbol Text="hello world" HaloColor="@(new MapColor("black"))" HaloSize="1pt" />
```

## Line height

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:LineHeight#1 hash: a5335a1f8067eee4 -->

```razor
@* LineHeight is a multiplier of the font size. *@
<TextSymbol Text="hello world"
            Color="@(new MapColor("blue"))"
            HaloColor="@(new MapColor("white"))"
            HaloSize="1"
            LineHeight="1.5" />
```

## Line width

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:LineWidth#1 hash: 90956fc47fb2e5a3 -->

```razor
@* LineWidth caps the text width before it wraps. *@
<TextSymbol Text="hello world"
            Color="@(new MapColor("blue"))"
            HaloColor="@(new MapColor("white"))"
            HaloSize="1"
            LineWidth="200" />
```

## Offset in points

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:Xoffset#1 hash: f35221194c1ed9aa -->

```razor
<TextSymbol Text="hello world" Xoffset="3" />
```

## Offset in pixels

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:Xoffset#2 hash: 9699041a38e0ee32 -->

```razor
<TextSymbol Text="hello world" Xoffset="6px" />
```

## Offset in points as a value

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:Xoffset#3 hash: 0320a62975f33e57 -->

```razor
<TextSymbol Text="hello world" Xoffset="3pt" />
```

## Vertical offset in points

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:Yoffset#1 hash: af4058c1f6acb89a -->

```razor
<TextSymbol Text="hello world" Yoffset="3" />
```

## Vertical offset in pixels

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:Yoffset#2 hash: ab72c2744503c0ff -->

```razor
<TextSymbol Text="hello world" Yoffset="6px" />
```

## Vertical offset in points as a value

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol#property:Yoffset#3 hash: 5d5048c204dc8f5f -->

```razor
<TextSymbol Text="hello world" Yoffset="3pt" />
```
