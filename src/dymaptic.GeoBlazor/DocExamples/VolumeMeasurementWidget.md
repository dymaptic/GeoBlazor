## Connect a volume measurement analysis

<!-- key: dymaptic.GeoBlazor.Components.Widgets.VolumeMeasurementWidget#property:Analysis#2 hash: d9057439a5f3efed -->

```csharp
// ArcGIS builds the analysis, adds it to view.analyses and assigns it to the widget.
// GeoBlazor does the same with the view's Analyses parameter and the widget's Analysis parameter.
var volumeMeasurementAnalysis = new VolumeMeasurementAnalysis(
    geometry: new Polygon(
        rings:
        [
            new MapPath(
                new MapPoint(-13624861.22274897, 4550346.5519295, 63.378210234455764),
                new MapPoint(-13624935.305160372, 4550273.144585712, 63.37829629518092),
                new MapPoint(-13624995.61798748, 4550334.030096778, 63.37819860037416),
                new MapPoint(-13624921.53589075, 4550407.42357004, 63.3783810287714),
                new MapPoint(-13624861.22274897, 4550346.5519295, 63.378210234455764))
        ],
        spatialReference: new SpatialReference(wkid: 102100)));

sceneView.Analyses = [volumeMeasurementAnalysis];
volumeMeasurementWidget.Analysis = volumeMeasurementAnalysis;
```
