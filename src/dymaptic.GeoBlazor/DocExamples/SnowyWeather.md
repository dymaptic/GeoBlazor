## Configure snowy weather in a scene

<!-- key: dymaptic.GeoBlazor.Components.SnowyWeather#class:SnowyWeather#1 hash: f60de1d13a84eb9f -->

```razor
@* GeoBlazor: Set SnowyWeather in the SceneView's Environment component. *@
<SceneView Longitude="-118.80" Latitude="33.96" Zoom="13">
    <Map Basemap="satellite" Ground="world-elevation" />
    <SceneViewEnvironment>
        <SnowyWeather CloudCover="0.8" Precipitation="0.3" SnowCover="SnowCover.Enabled" />
    </SceneViewEnvironment>
</SceneView>
```

## Update weather settings

<!-- key: dymaptic.GeoBlazor.Components.SnowyWeather#class:SnowyWeather#2 hash: 0eddc4bc1322dca4 -->

```csharp
// GeoBlazor: Update the environment's weather via SetEnvironment.
await view.SetEnvironment(new SceneViewEnvironment
{
    Weather = new SnowyWeather(cloudCover: 0.4, precipitation: 0.3)
});
```
