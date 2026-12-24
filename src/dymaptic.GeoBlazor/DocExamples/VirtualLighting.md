## Virtual lighting type

<!-- key: dymaptic.GeoBlazor.Components.VirtualLighting#class:VirtualLighting#1 hash: 5d9986dcc30a0b29 -->

```razor
<SceneView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap BasemapId="arcgis/satellite" />
        <Ground Opacity="1" NavigationConstraint="NavigationConstraint.StayAbove">
            <ElevationSource Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
        </Ground>
    </Map>
    <SceneViewEnvironment>
        @* ArcGIS: type: "virtual" autocasts to new VirtualLighting(). GeoBlazor renders it as a component. *@
        <VirtualLighting />
    </SceneViewEnvironment>
</SceneView>
```

## Direct shadows enabled

<!-- key: dymaptic.GeoBlazor.Components.VirtualLighting#class:VirtualLighting#2 hash: 4f560620af11c257 -->

```razor
<SceneView>
    <SceneViewEnvironment>
        <VirtualLighting DirectShadowsEnabled="true" />
    </SceneViewEnvironment>
</SceneView>
```
