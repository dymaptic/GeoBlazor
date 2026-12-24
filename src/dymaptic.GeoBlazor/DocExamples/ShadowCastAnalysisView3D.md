## Retrieve analysis view

<!-- key: dymaptic.GeoBlazor.Components.ShadowCastAnalysisView3D#class:ShadowCastAnalysisView3D#1 hash: 1e1b3c3c8a47cb9b -->

```razor
@* Use OnViewAnalysisViewCreate event to capture the analysis view when it's created. *@
<SceneView OnViewAnalysisViewCreateFunction="@HandleAnalysisViewCreate">
    <WebScene />
    <ShadowCastAnalysis @ref="_analysis" />
</SceneView>

@code {
    private ShadowCastAnalysis? _analysis;
    private ShadowCastAnalysisView3D? _analysisView;
    
    private Task HandleAnalysisViewCreate(AnalysisViewCreateEvent createEvent)
    {
        if (createEvent.AnalysisView is ShadowCastAnalysisView3D shadowView)
        {
            _analysisView = shadowView;
        }
        return Task.CompletedTask;
    }
}
```

## Get shadow duration at screen point

<!-- key: dymaptic.GeoBlazor.Components.ShadowCastAnalysisView3D#parameter:GetDurationAtScreen.Point#1 hash: c7a6f8a414afe7f9 -->

```csharp
// ArcGIS: view.on("pointer-move", async (event) => { ... }).
// GeoBlazor: use the view's OnPointerMove event with an EventCallback.
// The duration is in milliseconds.
var analysisView = new ShadowCastAnalysisView3D();

async Task HandlePointerMove(PointerMoveEvent moveEvent)
{
    var screenPoint = new ScreenPoint(moveEvent.X, moveEvent.Y);
    double? duration = await analysisView.GetDurationAtScreen(screenPoint);
    // ... do something with the duration
}
```
