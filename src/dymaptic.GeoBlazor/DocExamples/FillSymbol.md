## Outline

<!-- key: dymaptic.GeoBlazor.Components.Symbols.FillSymbol#property:Outline#1 hash: 7cc014eefe5658ed -->

```razor
@* The outline is a SimpleLineSymbol in GeoBlazor, nested as child markup. *@
<SimpleFillSymbol Color="@(new MapColor("red"))">
    <Outline Color="@(new MapColor(128, 128, 128, 0.5))" Width="0.5" />
</SimpleFillSymbol>
```
