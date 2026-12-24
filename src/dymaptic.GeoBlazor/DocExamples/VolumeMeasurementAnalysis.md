## Create and retrieve volume measurement

<!-- key: dymaptic.GeoBlazor.Components.VolumeMeasurementAnalysis#class:VolumeMeasurementAnalysis#1 hash: 4702d8cb092b41a0 -->

```csharp
// GeoBlazor: Create analysis with measure type and geometry, then add to view.
var analysis = new VolumeMeasurementAnalysis(
    measureType: VolumeMeasureType.Stockpile,
    geometry: new Polygon()
);

await view.AddToAnalyses(analysis);

// Retrieve the analysis view and wait for the result to be available.
var analysisView = await view.WhenAnalysisView(analysis) as VolumeMeasurementAnalysisView3D;

if (analysisView is not null)
{
    while (analysisView.Result is null)
    {
        await Task.Delay(100);
    }

    VolumeMeasurementResult? result = analysisView.Result;
}
```

## Place volume measurement interactively

<!-- key: dymaptic.GeoBlazor.Components.VolumeMeasurementAnalysis#class:VolumeMeasurementAnalysis#2 hash: ca09bb6c2f0cb0b8 -->

```csharp
var analysis = new VolumeMeasurementAnalysis();
var cancellationTokenSource = new CancellationTokenSource();

try
{
    var analysisView = await view.WhenAnalysisView(analysis) as VolumeMeasurementAnalysisView3D;

    if (analysisView is not null)
    {
        // GeoBlazor: Place() lets the user draw the measurement polygon interactively.
        await analysisView.Place(cancellationTokenSource.Token);
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}

// Cancel the placement at some later point by calling cancellationTokenSource.Cancel().
```
