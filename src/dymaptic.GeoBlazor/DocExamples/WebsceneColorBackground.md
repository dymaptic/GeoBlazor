## Opaque color background

<!-- key: dymaptic.GeoBlazor.Components.WebsceneColorBackground#class:WebsceneColorBackground#1 hash: 8fc198840fd7e537 -->

```razor
<SceneView>
    <WebScene />
    <SceneViewEnvironment StarsEnabled="false" AtmosphereEnabled="false">
        <WebsceneColorBackground Color="@(new MapColor(255, 252, 244, 1))" />
    </SceneViewEnvironment>
</SceneView>
```

## Transparent background

<!-- key: dymaptic.GeoBlazor.Components.WebsceneColorBackground#class:WebsceneColorBackground#2 hash: 78e9a48893e46895 -->

```razor
@* Set AlphaCompositingEnabled to true for a transparent background. *@
<SceneView AlphaCompositingEnabled="true">
    <WebScene />
    <SceneViewEnvironment StarsEnabled="false" AtmosphereEnabled="false">
        <WebsceneColorBackground Color="@(new MapColor(255, 252, 244, 0.4))" />
    </SceneViewEnvironment>
</SceneView>
```
