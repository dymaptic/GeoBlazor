## Simple line symbol

<!-- key: dymaptic.GeoBlazor.Components.Symbols.SimpleLineSymbol#class:SimpleLineSymbol#1 hash: 01e92d61efe543b6 -->

```razor
@* A width without a unit is points, so 2px is 1.5pt. *@
<SimpleLineSymbol Color="@(new MapColor("lightblue"))" Width="1.5" Style="ShortDot" />
```

## Marker

<!-- key: dymaptic.GeoBlazor.Components.Symbols.SimpleLineSymbol#property:Marker#1 hash: cf954d2ef7224a6a -->

```razor
@* Places a blue diamond marker at the beginning of the line symbol. *@
<SimpleLineSymbol>
    <LineSymbolMarker Color="@(new MapColor("blue"))" Placement="Begin" Style="Diamond" />
</SimpleLineSymbol>
```

## Miter limit

<!-- key: dymaptic.GeoBlazor.Components.Symbols.SimpleLineSymbol#property:MiterLimit#1 hash: 674144f3f5377943 -->

```csharp
// Miter joins that would be twice as wide as the line itself are replaced by bevel joins.
SimpleLineSymbol symbol = new() { MiterLimit = 2 };
```
