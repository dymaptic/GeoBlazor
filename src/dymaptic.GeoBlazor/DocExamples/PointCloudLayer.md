## Point cloud layer from a scene service

<!-- key: dymaptic.GeoBlazor.Components.Layers.PointCloudLayer#class:PointCloudLayer#1 hash: 1e3ec7a0f1404bac -->

```razor
<SceneView CameraHeading="0" CameraTilt="45">
    <Map>
        <PointCloudLayer Url="https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BARNEGAT_BAY_LiDAR_UTM/SceneServer" />
    </Map>
</SceneView>
```

## Cached statistics for a field

<!-- key: dymaptic.GeoBlazor.Components.Layers.PointCloudLayer#parameter:QueryCachedStatistics.Options#1 hash: 04b6ca328a149aaa -->

```csharp
// ArcGIS resolves queryCachedStatistics() with a statistics object; GeoBlazor returns it as JSON.
string? statistics = await layer.QueryCachedStatistics("ELEVATION");

Console.WriteLine(statistics);
```

## Value filter on a classification field

<!-- key: dymaptic.GeoBlazor.Components.Layers.PointCloudLayer#property:Filters#1 hash: 380809516a9c4e44 -->

```csharp
var layer = new PointCloudLayer(url: "https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BARNEGAT_BAY_LiDAR_UTM/SceneServer",
    filters:
    [
        // Include only the points classified as ground (2) or building (6).
        new PointCloudValueFilter(Field: "CLASS_CODE",
            Mode: PointCloudValueFilterMode.Include,
            Values: [2, 6])
    ]);
```

## RGB renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.PointCloudLayer#property:Renderer#1 hash: 65095d6cd2f57d6f -->

```razor
<PointCloudLayer Url="https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BARNEGAT_BAY_LiDAR_UTM/SceneServer">
    @* Colors every point from the RGB attribute. *@
    <PointCloudRGBRenderer Field="RGB" />
</PointCloudLayer>
```

## Out fields: every field

<!-- key: dymaptic.GeoBlazor.Components.Layers.PointCloudLayer#property:OutFields#1 hash: 9c91a0cc5cc2a836 -->

```razor
@* "*" asks the layer for every field the service publishes. *@
<PointCloudLayer Url="https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BARNEGAT_BAY_LiDAR_UTM/SceneServer"
                 OutFields="@_allFields" />

@code {
    private readonly string[] _allFields = ["*"];
}
```

## Out fields: a named subset

<!-- key: dymaptic.GeoBlazor.Components.Layers.PointCloudLayer#property:OutFields#2 hash: 34093faf7548a13e -->

```razor
@* These fields join the layer view's availableFields, and are what client-side queries and filters use. *@
<PointCloudLayer Url="https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BARNEGAT_BAY_LiDAR_UTM/SceneServer"
                 OutFields="@_fields" />

@code {
    private readonly string[] _fields = ["ELEVATION", "RGB", "CLASS_CODE"];
}
```
