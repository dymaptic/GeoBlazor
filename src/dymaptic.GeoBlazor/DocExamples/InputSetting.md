## Input settings for a utility network trace

<!-- key: dymaptic.GeoBlazor.Components.InputSetting#class:InputSetting#1 hash: fda20c3cb3ec0b86 -->

```csharp
// ArcGIS sets utilityNetworkTrace.inputSettings to a list of starting points and barriers.
// GeoBlazor models each entry as an InputSetting, but the trace widget does not expose the
// collection yet, so the list can be built but not attached.
InputSetting[] inputSettings =
[
    new(
        label: "Start locations",
        description: "Add starting locations before running a trace!",
        symbol: new SimpleMarkerSymbol(
            style: SimpleMarkerSymbolStyle.Cross,
            color: new MapColor("blue"),
            size: new Dimension(8),
            outline: new Outline(color: new MapColor(255, 255, 0), width: new Dimension(3))))
];
```
