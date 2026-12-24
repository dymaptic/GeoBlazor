## Area measurement analysis view

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurementAnalysisView2D#class:AreaMeasurementAnalysisView2D#1 hash: 924a771264f28e4f -->

```razor
@* ArcGIS: view.analyses.add(analysis), then await view.whenAnalysisView(analysis). In GeoBlazor the
   analysis renders as a child of MapView and the view exposes the same wait call. *@
<MapView @ref="_mapView" Longitude="-118.805" Latitude="34.027" Zoom="13">
    <AreaMeasurementAnalysis @ref="_analysis" />
</MapView>

@code {
    private MapView? _mapView;
    private AreaMeasurementAnalysis? _analysis;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || _mapView is null || _analysis is null)
        {
            return;
        }

        var analysisView = await _mapView.WhenAnalysisView(_analysis);

        if (analysisView is AreaMeasurementAnalysisView2D areaView)
        {
            // The analysis view drives the interactive placement and holds the result.
            AreaMeasurementPlacementResult? result = await areaView.Place();
        }
    }
}
```
