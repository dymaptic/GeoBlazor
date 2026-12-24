## Line symbol marker

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LineSymbolMarker#class:LineSymbolMarker#1 hash: 8df0e0fbd78e112d -->

```razor
@* A blue cross marker at the beginning of the line. *@
<SimpleLineSymbol Color="@(new MapColor("gray"))" Width="1.5">
    <LineSymbolMarker Style="Cross" Color="@(new MapColor("blue"))" Placement="Begin" />
</SimpleLineSymbol>
```
