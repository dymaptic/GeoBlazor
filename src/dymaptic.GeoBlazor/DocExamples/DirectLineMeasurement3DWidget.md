## Read the measurement result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DirectLineMeasurement3DWidget#property:Analysis#1 hash: e14b7162ddfc1caf -->

```csharp
// ArcGIS takes the analysis the widget created and watches analysisView.result with reactiveUtils.
// GeoBlazor exposes the analysis on the widget, so its start, end and unit are read when needed.
DirectLineMeasurementAnalysis? analysis = directLineMeasurement.Analysis;

if (analysis is not null)
{
    Console.WriteLine($"From {analysis.StartPoint} to {analysis.EndPoint} in {analysis.Unit}");
}
```

## Measure between two points in a scene

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DirectLineMeasurement3DWidget#property:Analysis#2 hash: 00463eeed3507545 -->

```razor
@* ArcGIS builds the analysis, adds it to the scene's analyses, then hands it to the widget. GeoBlazor
   nests the analysis inside the widget and the scene picks it up from there. *@
<SceneView Longitude="-122.419" Latitude="37.775" ZIndex="200" Tilt="45">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
    <DirectLineMeasurement3DWidget>
        <DirectLineMeasurementAnalysis StartPoint="@_startPoint" EndPoint="@_endPoint" />
    </DirectLineMeasurement3DWidget>
</SceneView>

@code {
    private readonly Point _startPoint = new(x: -13624995.61798748, y: 4550334.030096778,
        z: 63.378, spatialReference: new SpatialReference(3857));

    private readonly Point _endPoint = new(x: -13624921.53589075, y: 4550407.42357004,
        z: 63.378, spatialReference: new SpatialReference(3857));
}
```
