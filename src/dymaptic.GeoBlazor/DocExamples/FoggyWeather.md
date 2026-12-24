## Foggy weather on a scene view

<!-- key: dymaptic.GeoBlazor.Components.FoggyWeather#class:FoggyWeather#1 hash: a9e7d4dfcff0c2ab -->

```razor
@* ArcGIS: environment.weather = { type: "foggy", fogStrength: 0.8 }.
   GeoBlazor: a SceneViewEnvironment whose Weather is the FoggyWeather component value. *@
<SceneView Latitude="34.027" Longitude="-118.805" Zoom="1" Environment="@_environment">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</SceneView>

@code {
    private readonly SceneViewEnvironment _environment = new(weather: new FoggyWeather(0.8));
}
```

## Change the fog strength after render

<!-- key: dymaptic.GeoBlazor.Components.FoggyWeather#class:FoggyWeather#2 hash: ca1b20b8d817af50 -->

```csharp
// ArcGIS: view.environment.weather = { type: "foggy", fogStrength: 0.4 }.
sceneView.Environment = new SceneViewEnvironment(weather: new FoggyWeather(0.4));
```
