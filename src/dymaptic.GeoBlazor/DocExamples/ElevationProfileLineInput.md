## Input profile line

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileLineInput#class:ElevationProfileLineInput#1 hash: 92114a4bd8dfd237 -->

```csharp
// ArcGIS: profiles: [{ type: "input", color }] drawn against a z-enabled Polyline.
// GeoBlazor: the input line reads the z values of the analysis geometry.
var profile = new ElevationProfileLineInput(color: new MapColor("orange"));

var analysis = new ElevationProfileAnalysis(
    profiles: [profile],
    geometry: zEnrichedLine);
```
