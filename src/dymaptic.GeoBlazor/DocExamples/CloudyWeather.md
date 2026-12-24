## Cloudy weather on a scene

<!-- key: dymaptic.GeoBlazor.Components.CloudyWeather#class:CloudyWeather#1 hash: 2e11147348caccdc -->

```razor
<SceneView Longitude="-122" Latitude="38" Zoom="12">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
    @* ArcGIS autocasts environment.weather to a CloudyWeather. GeoBlazor renders the weather type
       as a child, where cloudCover goes from 0 (clear) to 1 (fully overcast). *@
    <SceneViewEnvironment Weather="@(new CloudyWeather(0.8))" />
</SceneView>
```

## Change the cloud cover after the scene renders

<!-- key: dymaptic.GeoBlazor.Components.CloudyWeather#class:CloudyWeather#2 hash: 8c643e9f9399ff71 -->

```csharp
// ArcGIS: view.environment.weather = { type: "cloudy", cloudCover: 0.4 }.
var environment = new SceneViewEnvironment { Weather = new CloudyWeather(0.4) };

await sceneView.SetEnvironment(environment);
```
