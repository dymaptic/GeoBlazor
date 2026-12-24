## Simple marker symbol

<!-- key: dymaptic.GeoBlazor.Components.Symbols.SimpleMarkerSymbol#class:SimpleMarkerSymbol#1 hash: 89616e05972bc2cd -->

```razor
@* Size accepts a Dimension, so "8px" stays eight pixels. The outline width is in points. *@
<SimpleMarkerSymbol Style="Square" Color="@(new MapColor("blue"))" Size="8px">
    <Outline Color="@(new MapColor(255, 255, 0))" Width="3" />
</SimpleMarkerSymbol>
```

## Outline

<!-- key: dymaptic.GeoBlazor.Components.Symbols.SimpleMarkerSymbol#property:Outline#1 hash: e848d436bdb9868d -->

```razor
<SimpleMarkerSymbol Color="@(new MapColor("red"))">
    <Outline Color="@(new MapColor(128, 128, 128, 0.5))" Width="0.5px" />
</SimpleMarkerSymbol>
```
