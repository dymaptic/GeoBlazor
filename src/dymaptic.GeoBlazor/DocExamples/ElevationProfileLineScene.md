## Scene profile line

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileLineScene#class:ElevationProfileLineScene#1 hash: 99421773655336d7 -->

```csharp
// ArcGIS: profiles: [{ type: "scene", exclude: [view.map.ground] }].
// GeoBlazor: the scene line lists what it samples, and Ground is one of the allowed items.
var analysis = new ElevationProfileAnalysis(
    profiles:
    [
        new ElevationProfileLineScene(exclude: [sceneView.Ground!])
    ]);
```

## Exclude the ground from sampling

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileLineScene#property:Exclude#1 hash: 69d58fd8bdcbe6e6 -->

```csharp
// ArcGIS: exclude holds the surfaces and layers the line skips.
var profile = new ElevationProfileLineScene();

await profile.AddToExclude(sceneView.Ground!);
```

## Include only one layer in sampling

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileLineScene#property:Include#1 hash: 4d352d4e325b3a07 -->

```csharp
// ArcGIS: include: [myGraphicsLayer] samples only that layer for this profile line.
var layer = new GraphicsLayer();

var profile = new ElevationProfileLineScene(include: [layer]);
```
