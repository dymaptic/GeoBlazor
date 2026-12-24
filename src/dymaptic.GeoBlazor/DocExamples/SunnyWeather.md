## Set weather on scene view environment

<!-- key: dymaptic.GeoBlazor.Components.SunnyWeather#class:SunnyWeather#1 hash: f03eab141219e96f -->

```razor
<SceneView Longitude="-122" Latitude="37" Zoom="10">
    <WebScene>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisSatellite" />
        </Basemap>
        <Ground>
            <ElevationLayer Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
        </Ground>
    </WebScene>
    <SceneViewEnvironment>
        <SunnyWeather CloudCover="0.8" />
    </SceneViewEnvironment>
</SceneView>
```

## Update weather after initialization

<!-- key: dymaptic.GeoBlazor.Components.SunnyWeather#class:SunnyWeather#2 hash: e3e469180ce04e12 -->

```csharp
// ArcGIS: view.environment.weather = { type: "sunny", cloudCover: 0.4 }.
// GeoBlazor: update the weather via the view's SetEnvironmentWeather method.
var weather = new SunnyWeather(cloudCover: 0.4);
await view.SetEnvironmentWeather(weather);
```
