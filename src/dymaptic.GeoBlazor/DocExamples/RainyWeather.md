## Rainy weather on a scene view

<!-- key: dymaptic.GeoBlazor.Components.RainyWeather#class:RainyWeather#1 hash: 3be228bbc5ed8ccd -->

```razor
@* ArcGIS autocasts { type: "rainy", cloudCover, precipitation } into a RainyWeather.
   GeoBlazor passes the weather object to the scene view's environment. *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
        <Ground WorldElevation="true" />
    </Map>
    <SceneViewEnvironment Weather="@(new RainyWeather(cloudCover: 0.8, precipitation: 0.3))" />
</SceneView>
```

## Change the weather on an existing view

<!-- key: dymaptic.GeoBlazor.Components.RainyWeather#class:RainyWeather#2 hash: 4ec8f0d924de523b -->

```csharp
// ArcGIS: view.environment.weather = { type: "rainy", cloudCover: 0.4, precipitation: 0.3 }.
var environment = new SceneViewEnvironment(weather: new RainyWeather(cloudCover: 0.4, precipitation: 0.3));
await _sceneView.SetEnvironment(environment);
```
