## Gaussian splat layer from a tileset

<!-- key: dymaptic.GeoBlazor.Components.Layers.GaussianSplatLayer#class:GaussianSplatLayer#1 hash: 80cf663cba0307f2 -->

```razor
<SceneView Zoom="1" Latitude="34.0561" Longitude="-117.1957">
    <Map>
        @* A Gaussian splat layer draws a captured 3D scene, so it belongs in a scene view. *@
        <GaussianSplatLayer Url="https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Portcoast_industrial/3DTilesServer/tileset.json" />
    </Map>
</SceneView>
```

## Gaussian splat layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.GaussianSplatLayer#class:GaussianSplatLayer#2 hash: bdc28365351beda3 -->

```razor
<SceneView Zoom="1" Latitude="34.0561" Longitude="-117.1957">
    <Map>
        @* The portal item replaces the tileset URL as the layer's source. *@
        <GaussianSplatLayer>
            <PortalItem PortalItemId="01596d71a5ce40ec8a6f21baad6e5b6f" />
        </GaussianSplatLayer>
    </Map>
</SceneView>
```
