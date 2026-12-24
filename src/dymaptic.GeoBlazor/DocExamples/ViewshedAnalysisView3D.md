## Create viewshed analysis view

<!-- key: dymaptic.GeoBlazor.Components.ViewshedAnalysisView3D#class:ViewshedAnalysisView3D#1 hash: ae38fc22c97451b2 -->

```razor
@inject SceneView View

@code {
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender) return;

        // Create the new analysis and add it to the view.
        var analysis = new ViewshedAnalysis();
        await View.SetAnalyses(analysis);
    }

    // GeoBlazor raises OnViewAnalysisViewCreate with the ViewshedAnalysisView3D when the analysis is
    // added, so the view arrives as an event argument instead of from view.whenAnalysisView().
}
```

## Create viewsheds with cancellation

<!-- key: dymaptic.GeoBlazor.Components.ViewshedAnalysisView3D#parameter:CreateViewsheds.Options#1 hash: 166739efb2f92e72 -->

```csharp
// GeoBlazor raises the analysis view on the view's OnViewAnalysisViewCreate event, so keep it as a field.
ViewshedAnalysisView3D? viewshedAnalysisView = null;
var cancellationTokenSource = new CancellationTokenSource();

Task OnAnalysisViewCreate(AnalysisViewCreateEvent e)
{
    if (e.AnalysisView is ViewshedAnalysisView3D view)
    {
        viewshedAnalysisView = view;
    }

    return Task.CompletedTask;
}

async Task CreateViewshedsAsync()
{
    if (viewshedAnalysisView is null) return;

    try
    {
        // CreateViewsheds takes a CancellationToken in place of the ArcGIS AbortController signal.
        await viewshedAnalysisView.CreateViewsheds(cancellationTokenSource.Token);
    }
    catch (OperationCanceledException)
    {
        Console.WriteLine("Creation operation was canceled.");
    }
}

// Cancel the placement operation at some later point.
cancellationTokenSource.Cancel();
```
