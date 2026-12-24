## Line of sight analysis with an observer and a target

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightAnalysis#class:LineOfSightAnalysis#1 hash: e18dd40f3563c842 -->

```csharp
// ArcGIS: new LineOfSightAnalysis({ observer, targets }), then view.analyses.add(analysis).
// GeoBlazor takes the same two parts, and pushes the analysis to the scene view.
var analysis = new LineOfSightAnalysis(
    observer: new LineOfSightAnalysisObserver(
        position: new Point(longitude: -117.18, latitude: 34.06, z: 100)),
    targets:
    [
        new LineOfSightAnalysisTarget(
            position: new Point(longitude: -117.17, latitude: 34.07, z: 100))
    ]);

await sceneView.SetAnalyses(analysis);
```

## Line of sight analysis in a layer

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightAnalysis#class:LineOfSightAnalysis#2 hash: d017eed8705436d0 -->

```razor
@* ArcGIS wraps the analysis in a LineOfSightLayer and adds it to the map.
   GeoBlazor nests the layer under the map and hands it the analysis. *@
<SceneView Longitude="-117.18" Latitude="34.06" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
        <LineOfSightLayer Analysis="@_analysis" />
    </Map>
</SceneView>

@code {
    private readonly LineOfSightAnalysis _analysis = new(
        observer: new LineOfSightAnalysisObserver(
            position: new Point(longitude: -117.18, latitude: 34.06, z: 100)),
        targets:
        [
            new LineOfSightAnalysisTarget(
                position: new Point(longitude: -117.17, latitude: 34.07, z: 100))
        ]);
}
```
