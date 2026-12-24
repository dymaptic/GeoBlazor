## Sun lighting in scene view

<!-- key: dymaptic.GeoBlazor.Components.SunLighting#class:SunLighting#1 hash: befeec00896b4edb -->

```razor
@* ArcGIS: environment.lighting = { type: "sun" }. GeoBlazor: render SunLighting as a child. *@
<SceneView Longitude="-118.2437" Latitude="34.0522" Zoom="10">
    <SceneViewEnvironment>
        <SunLighting />
    </SceneViewEnvironment>
    <WebScene>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisSatellite" />
        </Basemap>
        <Ground>
            <ElevationLayer Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
        </Ground>
    </WebScene>
</SceneView>
```

## Sun lighting with direct shadows

<!-- key: dymaptic.GeoBlazor.Components.SunLighting#class:SunLighting#2 hash: b3bfef3c4b58984e -->

```csharp
// ArcGIS: view.environment.lighting = { type: "sun", directShadowsEnabled: true }.
// GeoBlazor: SetLighting with a SunLighting instance.
await view.Environment.SetLighting(new SunLighting(directShadowsEnabled: true));
```
