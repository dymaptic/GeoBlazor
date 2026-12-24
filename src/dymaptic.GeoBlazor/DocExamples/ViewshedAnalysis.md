## Create and add viewshed analysis

<!-- key: dymaptic.GeoBlazor.Components.ViewshedAnalysis#class:ViewshedAnalysis#1 hash: e04acb892b029c18 -->

```csharp
var viewshed = new Viewshed(
    observer: new Point(),
    farDistance: 900,
    heading: 64,
    tilt: 84,
    horizontalFieldOfView: 85,
    verticalFieldOfView: 52
);

var analysis = new ViewshedAnalysis(viewsheds: new[] { viewshed });

// GeoBlazor: Add analysis to the view's Analyses collection.
await view.AddToAnalyses(analysis);
```

## Place a viewshed interactively

<!-- key: dymaptic.GeoBlazor.Components.ViewshedAnalysis#class:ViewshedAnalysis#2 hash: 4c4692897b291216 -->

```csharp
var analysis = new ViewshedAnalysis();
var cancellationTokenSource = new CancellationTokenSource();

try
{
    // GeoBlazor: Get the analysis view, then start interactive placement.
    ViewshedAnalysisView3D? analysisView =
        await view.WhenAnalysisView(analysis) as ViewshedAnalysisView3D;

    if (analysisView is not null)
    {
        await analysisView.Place(cancellationTokenSource.Token);
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}

// Cancel the placement operation at some later point.
cancellationTokenSource.Cancel();
```

## Enable interactive editing

<!-- key: dymaptic.GeoBlazor.Components.ViewshedAnalysis#class:ViewshedAnalysis#3 hash: 072bf5df158cb3e6 -->

```csharp
var analysis = new ViewshedAnalysis();

// GeoBlazor: Set Interactive property to allow selecting and editing viewsheds.
var analysisView = await view.WhenAnalysisView(analysis) as ViewshedAnalysisView3D;

if (analysisView is not null)
{
    analysisView.Interactive = true;
    await analysisView.SetInteractive(true);
}
```
