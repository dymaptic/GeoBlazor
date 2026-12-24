## Read the measurement result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.AreaMeasurement3DWidget#property:Analysis#1 hash: 23c174b3b34e5a15 -->

```csharp
// ArcGIS takes the analysis the widget created and watches analysisView.result with reactiveUtils.
// GeoBlazor exposes the analysis on the widget, so its geometry and unit are read when needed.
AreaMeasurementAnalysis? analysis = areaMeasurement.Analysis;

if (analysis is not null)
{
    Console.WriteLine($"Measuring {analysis.Geometry?.Rings.Count} rings in {analysis.Unit}");
}
```

## Measure a polygon in a projected spatial reference

<!-- key: dymaptic.GeoBlazor.Components.Widgets.AreaMeasurement3DWidget#property:Analysis#2 hash: f240e48e56e5a430 -->

```razor
@* ArcGIS builds the analysis, adds it to the scene's analyses, then hands it to the widget. GeoBlazor
   nests the analysis inside the widget and the scene picks it up from there. *@
<SceneView Longitude="-122.419" Latitude="37.775" ZIndex="200" Tilt="45">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
    <AreaMeasurement3DWidget>
        <AreaMeasurementAnalysis>
            <Polygon Rings="@_rings" SpatialReference="@(new SpatialReference(3857))" HasZ="true" />
        </AreaMeasurementAnalysis>
    </AreaMeasurement3DWidget>
</SceneView>

@code {
    private readonly List<MapPath> _rings =
    [
        new MapPath(
            new MapPoint(-13624861.22274897, 4550346.5519295, 63.378210234455764),
            new MapPoint(-13624935.305160372, 4550273.144585712, 63.37829629518092),
            new MapPoint(-13624995.61798748, 4550334.030096778, 63.37819860037416),
            new MapPoint(-13624921.53589075, 4550407.42357004, 63.3783810287714),
            new MapPoint(-13624861.22274897, 4550346.5519295, 63.378210234455764))
    ];
}
```
