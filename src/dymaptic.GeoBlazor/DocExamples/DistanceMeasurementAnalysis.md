## Measure along a polyline

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurementAnalysis#class:DistanceMeasurementAnalysis#1 hash: 016cae87799e63c7 -->

```razor
<MapView Longitude="-117.19" Latitude="34.05" Zoom="13">
    @* ArcGIS: new DistanceMeasurementAnalysis({ geometry }) then view.analyses.add(analysis).
       GeoBlazor renders the analysis inside the view with its geometry set. *@
    <DistanceMeasurementAnalysis Geometry="@_polyline" />
</MapView>

@code {
    private readonly Polyline _polyline = new(paths:
    [
        new MapPath(new MapPoint(-117.19, 34.05), new MapPoint(-117.18, 34.06))
    ]);
}
```
