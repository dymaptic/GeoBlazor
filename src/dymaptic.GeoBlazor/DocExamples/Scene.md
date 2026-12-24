## Hit test on click

<!-- key: dymaptic.GeoBlazor.Components.Scene#event:ViewClick#1 hash: 60745ff22902f3fc -->

```razor
@* ArcGIS web components use addEventListener("arcgisViewClick"). GeoBlazor uses OnViewClick. *@
<SceneView @ref="sceneView" Class="map-view" OnViewClick="OnSceneClick">
    <Scene>
        <FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Trees/FeatureServer/0" />
    </Scene>
</SceneView>

@code {
    private SceneView? sceneView;

    private async Task OnSceneClick(ClickEvent clickEvent)
    {
        if (sceneView == null) return;

        // A ScreenPoint carries the click position in screen coordinates.
        var screenPoint = new ScreenPoint(X: clickEvent.X, Y: clickEvent.Y);

        // HitTest returns the hit test results for the clicked location.
        SceneViewHitTestResult? response = await sceneView.HitTest(screenPoint);

        if (response?.Results?.Length > 0)
        {
            var result = response.Results[0];
            // Process the result…
        }
    }
}
```

## Hit test with result details

<!-- key: dymaptic.GeoBlazor.Components.Scene#method:HitTest#1 hash: f559106d5d6a45c3 -->

```razor
<SceneView @ref="sceneView" Class="map-view" OnViewClick="OnSceneClick">
    <Scene>
        <FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Trees/FeatureServer/0" />
    </Scene>
</SceneView>

@code {
    private SceneView? sceneView;

    private async Task OnSceneClick(ClickEvent clickEvent)
    {
        if (sceneView == null) return;

        var screenPoint = new ScreenPoint(X: clickEvent.X, Y: clickEvent.Y);
        SceneViewHitTestResult? response = await sceneView.HitTest(screenPoint);

        if (response?.Results?.Length > 0)
        {
            var result = response.Results[0];
            // Check whether the hit landed on a graphic and read its map point.
            if (result.MapPoint != null)
            {
                Console.WriteLine($"Hit graphic at ({result.MapPoint.Longitude}, {result.MapPoint.Latitude})");
            }
            else
            {
                Console.WriteLine("Did not hit any graphic");
            }
        }
    }
}
```

## Alpha compositing enabled

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:AlphaCompositingEnabled#1 hash: f174321c0c10fe79 -->

```razor
@* Create a view with a fully transparent background *@
<Scene AlphaCompositingEnabled="true">
    <Map Basemap="@_basemap" />
    <SceneViewEnvironment>
        <WebmapColorBackground Color="@(new MapColor(0, 0, 0, 0))" />
    </SceneViewEnvironment>
</Scene>

@code {
    private Basemap? _basemap;
}
```

## Add analysis

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Analyses#1 hash: 6ef815dc819d1896 -->

```razor
@* In GeoBlazor, analyses are rendered as children of the Scene component. *@
<Scene>
    <Map />
    <LineOfSightAnalysis Observer="@_observer" />
</Scene>

@code {
    private LineOfSightAnalysisObserver? _observer;
}
```

## Clipping area

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:ClippingArea#1 hash: 5427a6b9255e343d -->

```csharp
// Get the current extent and reduce it to 50% of its original size
Extent? currentExtent = await scene.GetExtent();
if (currentExtent != null)
{
    Extent? clippingExtent = await currentExtent.Expand(0.5);
    await scene.SetClippingArea(clippingExtent);
}
```

## Environment lighting

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Environment#1 hash: 11f7f9b944e3250f -->

```razor
<Scene>
    <Map />
    <SceneViewEnvironment>
        <SunLighting Date="@DateTime.Now" DirectShadowsEnabled="true" />
    </SceneViewEnvironment>
</Scene>
```

## Environment background

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Environment#2 hash: 80b37bab4ec22585 -->

```razor
<Scene>
    <Map />
    <SceneViewEnvironment StarsEnabled="false" AtmosphereEnabled="false">
        <WebmapColorBackground Color="@(new MapColor(255, 252, 244, 1))" />
    </SceneViewEnvironment>
</Scene>
```

## Environment weather

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Environment#3 hash: f463f4dfe657188e -->

```razor
<Scene>
    <Map />
    <SceneViewEnvironment>
        <RainyWeather CloudCover="0.7" Precipitation="0.3" />
    </SceneViewEnvironment>
</Scene>
```

## Graphics collection

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Graphics#1 hash: 65aa91a1a25ee928 -->

```razor
@* Graphics are rendered as children of the Scene component. *@
<Scene>
    <Map />
    <Graphic Geometry="@_pointGeometry">
        <SimpleMarkerSymbol Color="@(new MapColor(255, 0, 0))" />
    </Graphic>
</Scene>

@code {
    private Point? _pointGeometry;
}
```

## Ground with world elevation

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Ground#1 hash: 797162a37ce406d5 -->

```razor
<Scene>
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <Ground WorldElevation="true" />
    </Map>
</Scene>
```

## Ground with custom elevation layers

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Ground#2 hash: de2382d06158d950 -->

```razor
<Scene>
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <Ground>
            <ElevationLayer Url="//elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
            <ElevationLayer Url="https://my.server.com/arcgis/rest/service/MyElevationService/ImageServer" />
        </Ground>
    </Map>
</Scene>
```

## Highlight options collection

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Highlights#2 hash: 6bc55709599e913d -->

```razor
<Scene Highlights="@_highlights">
    <Map />
</Scene>

@code {
    private readonly IReadOnlyList<HighlightOptions> _highlights =
    [
        new HighlightOptions(color: new MapColor("orange"), name: "default"),
        new HighlightOptions(color: new MapColor("magenta"), name: "temporary"),
        new HighlightOptions(color: new MapColor("cyan"), fillOpacity: 0.5, haloOpacity: 0, name: "table")
    ];
}
```

## Navigation configuration

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Navigation#1 hash: f6084d86d5223708 -->

```csharp
// Disable gamepad, right-click drag, mouse wheel zoom, touch pan, and momentum
var navigation = new Navigation(
    actionMap: new NavigationActionMap(
        dragSecondary: NavigationDragAction.None,
        mouseWheel: MouseWheelAction.None
    ),
    browserTouchPanEnabled: false,
    momentumEnabled: false
);

// Set the gamepad to disabled
navigation.Gamepad = new NavigationGamepadSettings(enabled: false);

// Apply to the scene
await scene.SetNavigation(navigation);
```

## Quality profile

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:QualityProfile#1 hash: 52ec88ec973d8aff -->

```razor
<Scene QualityProfile="SceneQualityProfile.High">
    <Map />
</Scene>
```

## Theme

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:Theme#1 hash: e9b3f26368e2ca0f -->

```csharp
// Update the theme to use purple graphics and slightly transparent green text
await scene.SetTheme(new Theme(
    accentColor: new MapColor("purple"),
    textColor: new MapColor(125, 255, 13, 0.9)
));
```

## Time extent

<!-- key: dymaptic.GeoBlazor.Components.Scene#property:TimeExtent#1 hash: d9d5c05e8dc27f30 -->

```razor
<Scene TimeExtent="@_timeExtent">
    <Map>
        <CSVLayer Url="http://test.com/daily-magazines-sold-in-new-york.csv">
            <TimeInfo StartField="SaleDate" />
        </CSVLayer>
    </Map>
</Scene>

@code {
    // Show sales for the last week of March 2019 only
    private readonly TimeExtent _timeExtent = new(
        start: new DateTime(2019, 3, 24),
        end: new DateTime(2019, 3, 31)
    );
}
```

## Wait for the view before adding layers

<!-- key: dymaptic.GeoBlazor.Components.Scene#parameter:ViewOnReady.Callback#1 hash: 69c9989ca120d4af -->

```csharp
// ArcGIS: await viewElement.viewOnReady(), then viewElement.map.add(layer).
// GeoBlazor awaits the same ready step, then adds the layer to the map object.
await sceneView.ViewOnReady();

var featureLayer = new FeatureLayer(
    url: "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Trees/FeatureServer/0");

await scene.Add(featureLayer);
```
