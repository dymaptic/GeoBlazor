## Analysis view for a line of sight analysis

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightAnalysisView3D#class:LineOfSightAnalysisView3D#1 hash: 8722eae13b7c45a3 -->

```csharp
// ArcGIS: view.analyses.add(analysis) then await view.whenAnalysisView(analysis).
// GeoBlazor has no whenAnalysisView call: the analysis view arrives in the scene's
// analysis-view-create event, which also carries the analysis it belongs to.
void OnAnalysisViewCreate(AnalysisViewCreateEvent createEvent)
{
    if (createEvent.Analysis != _analysis)
    {
        return;
    }

    if (createEvent.AnalysisView is LineOfSightAnalysisView3D analysisView)
    {
        IReadOnlyList<LineOfSightAnalysisResult>? results = analysisView.Results;
    }
}
```

## Line of sight result for one target

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightAnalysisView3D#property:Results#1 hash: a6b2b0d785bdd946 -->

```csharp
// ArcGIS: analysisView.results.at(targetIdx).
IReadOnlyList<LineOfSightAnalysisResult>? results = analysisView.Results;
LineOfSightAnalysisResult? result = results?[targetIdx];
bool? visible = result?.Visible;
```

## Find the line of sight result for a target

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightAnalysisView3D#property:Results#2 hash: 6c7febac6e9e49b2 -->

```csharp
// ArcGIS: analysisView.results.find((result) => result.target === targetObject).
LineOfSightAnalysisResult? result = analysisView.Results?
    .FirstOrDefault(candidate => candidate.Target == targetObject);
```
