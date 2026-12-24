## Glow on a sun-lit scene

<!-- key: dymaptic.GeoBlazor.Components.Glow#class:Glow#1 hash: 66f7dd38f81b1399 -->

```razor
@* ArcGIS: new SceneView({ environment: { lighting: { type: "sun", glow: { intensity: 0.2 } } } }).
   GeoBlazor nests each of those settings as a component. The ArcGIS "satellite" basemap is
   ArcgisImagery here. *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
        <Ground WorldElevation="true" />
    </Map>
    <SceneViewEnvironment>
        <SunLighting>
            <Glow Intensity="0.2" />
        </SunLighting>
    </SceneViewEnvironment>
</SceneView>
```

## Set the glow on an existing view

<!-- key: dymaptic.GeoBlazor.Components.Glow#class:Glow#2 hash: 0e91862a1611bc1a -->

```csharp
// ArcGIS: view.environment.lighting.glow = new Glow({ intensity: 0.8 }).
// GeoBlazor builds the lighting object and pushes it to the view, and each property has
// an awaited setter that also updates the JavaScript object.
var lighting = new SunLighting(glow: new Glow(0.8));
await view.SetEnvironment(new SceneViewEnvironment(lighting: lighting));

await lighting.SetGlow(new Glow(0.8));
```
