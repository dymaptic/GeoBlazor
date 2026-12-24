## Get the analysis view for an analysis

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileAnalysisView2D#class:ElevationProfileAnalysisView2D#1 hash: 3d96e51ffb3d47e6 -->

```csharp
// ArcGIS: view.analyses.add(analysis), then view.whenAnalysisView(analysis).
// GeoBlazor: the analysis joins the view's Analyses, and WhenAnalysisView waits for its view.
var analysis = new ElevationProfileAnalysis();

await mapView.AddToAnalyses(analysis);

ElevationProfileAnalysisView2D? analysisView = await mapView.WhenAnalysisView(analysis);
```

## Pick a feature on the profile

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileAnalysisView2D#parameter:PickFeature.Options#1 hash: 771c72ad06fe9fb1 -->

```csharp
// ArcGIS cancels analysisView.pickFeature() with an AbortController. GeoBlazor takes a CancellationToken.
using CancellationTokenSource cancellation = new();

Task<ElevationProfilePickResult?> pick = analysisView.PickFeature(cancellation.Token);

// Cancel the picking operation at some later point.
await cancellation.CancelAsync();
```

## Place a profile line interactively

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileAnalysisView2D#parameter:Place.Options#1 hash: 13c30385d43ef86f -->

```csharp
// ArcGIS: analysisView.place({ signal }) with an AbortController. GeoBlazor takes a CancellationToken.
using CancellationTokenSource cancellation = new();

ElevationProfilePlacementResult? result = await analysisView.Place(cancellation.Token);

// Calling Cancel from another handler ends the interactive placement.
await cancellation.CancelAsync();
```

## Watch the compute progress

<!-- key: dymaptic.GeoBlazor.Components.ElevationProfileAnalysisView2D#property:Progress#1 hash: 645742bf7f176021 -->

```csharp
// ArcGIS: reactiveUtils.watch(() => analysisView.progress). GeoBlazor has the same Progress
// property, plus an awaited getter that reads the current value from the view.
double? progress = analysisView.Progress;

progress = await analysisView.GetProgress();
```
