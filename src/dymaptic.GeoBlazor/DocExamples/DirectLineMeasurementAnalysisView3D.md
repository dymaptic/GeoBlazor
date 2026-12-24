## The analysis view for a direct line measurement

<!-- key: dymaptic.GeoBlazor.Components.DirectLineMeasurementAnalysisView3D#class:DirectLineMeasurementAnalysisView3D#1 hash: 1a8a4a3ff6df2801 -->

```csharp
// ArcGIS: view.analyses.add(analysis) then view.whenAnalysisView(analysis).
// GeoBlazor renders the analysis as a child of the scene view and hands its view to OnViewAnalysisViewCreate.
static async Task OnAnalysisViewCreate(AnalysisViewCreateEvent createEvent)
{
    if (createEvent.AnalysisView is not DirectLineMeasurementAnalysisView3D directLineView)
    {
        return;
    }

    DirectLineMeasurementAnalysisResult? result = await directLineView.GetResult();
    Console.WriteLine(result?.DirectDistance.Value);
}
```
