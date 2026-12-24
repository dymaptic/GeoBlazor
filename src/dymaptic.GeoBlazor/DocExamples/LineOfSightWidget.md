## Create and connect a line of sight analysis

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LineOfSightWidget#property:Analysis#2 hash: 390d644fb9cc68ae -->

```razor
@* ArcGIS adds the analysis to the scene's analyses collection and then hands it to the component.
   GeoBlazor nests the analysis inside the widget, and the scene supplies the analysis view. *@
<SceneView Longitude="-122.418" Latitude="37.775" ZIndex="120" Tilt="65">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
    <LineOfSightWidget>
        <LineOfSightAnalysis>
            <LineOfSightAnalysisObserver Position="@_observerPoint" />
            <LineOfSightAnalysisTarget Position="@_targetPoint" />
        </LineOfSightAnalysis>
    </LineOfSightWidget>
</SceneView>

@code {
    private readonly Point _observerPoint = new(x: -13624828.3377593, y: 4550305.319405007,
        z: 105.55, spatialReference: new SpatialReference(3857));

    private readonly Point _targetPoint = new(x: -13624944.17687458, y: 4550420.577689567, z: 0,
        spatialReference: new SpatialReference(3857));
}
```

## Read the line of sight results

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LineOfSightWidget#property:Analysis#1 hash: ab8eabc8b24b8be5 -->

```csharp
// ArcGIS takes the analysis the widget created and watches analysisView.results with reactiveUtils.
// GeoBlazor exposes the same analysis on the widget, and the scene raises a view-create event for it.
LineOfSightAnalysis? analysis = lineOfSight.Analysis;

if (analysis is not null)
{
    Console.WriteLine($"Analysis {analysis.AnalysisId} is valid: {analysis.Valid}");
}
```
