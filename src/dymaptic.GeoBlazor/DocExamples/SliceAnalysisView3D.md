## Retrieve analysis view for analysis

<!-- key: dymaptic.GeoBlazor.Components.SliceAnalysisView3D#class:SliceAnalysisView3D#1 hash: a976a890d9a96fd3 -->

```razor
@* ArcGIS: view.whenAnalysisView(analysis) waits for the analysis view. GeoBlazor: use the OnViewAnalysisViewCreate event. *@
<SceneView OnViewAnalysisViewCreateFunction="@OnAnalysisViewCreated">
    <SliceAnalysis @ref="_sliceAnalysis" />
</SceneView>

@code {
    private SliceAnalysis? _sliceAnalysis;
    private SliceAnalysisView3D? _analysisView;

    private Task OnAnalysisViewCreated(AnalysisViewCreateEvent e)
    {
        _analysisView = e.AnalysisView as SliceAnalysisView3D;
        return Task.CompletedTask;
    }
}
```
