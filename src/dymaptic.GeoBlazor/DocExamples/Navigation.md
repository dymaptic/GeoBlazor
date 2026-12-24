## Disable the middle button drag zoom

<!-- key: dymaptic.GeoBlazor.Components.Navigation#property:ActionMap#1 hash: d80a6e8c0a430537 -->

```csharp
// ArcGIS: view.navigation.actionMap.dragTertiary = "none", which turns off the default
// middle-button zoom in a scene view.
await _navigation.SetActionMap(new NavigationActionMap(dragTertiary: NavigationDragAction.None));
```

## Disable single touch panning

<!-- key: dymaptic.GeoBlazor.Components.Navigation#property:BrowserTouchPanEnabled#1 hash: 24325a80ef8dd88a -->

```csharp
// ArcGIS: view.navigation.browserTouchPanEnabled = false.
await _navigation.SetBrowserTouchPanEnabled(false);
```

## Disable the gamepad on a view

<!-- key: dymaptic.GeoBlazor.Components.Navigation#property:Gamepad#1 hash: 4b3ed3cf6c049ac2 -->

```razor
@* ArcGIS passes navigation: { gamepad: { enabled: false } } when it builds the view.
   GeoBlazor nests the same settings under the view. *@
<SceneView Longitude="176.171" Latitude="-37.660" Tilt="60">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
        <Ground WorldElevation="true" />
    </Map>
    <Navigation>
        <NavigationGamepadSettings Enabled="false" />
    </Navigation>
</SceneView>
```

## Disable pan momentum

<!-- key: dymaptic.GeoBlazor.Components.Navigation#property:MomentumEnabled#1 hash: 4f588bed138d4f91 -->

```csharp
// ArcGIS: view.navigation.momentumEnabled = false.
await _navigation.SetMomentumEnabled(false);
```
