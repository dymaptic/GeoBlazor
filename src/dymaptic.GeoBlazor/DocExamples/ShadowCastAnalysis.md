## Shadow cast analysis with total duration

<!-- key: dymaptic.GeoBlazor.Components.ShadowCastAnalysis#class:ShadowCastAnalysis#1 hash: a762d2f87941cddd -->

```csharp
var projectArea = new Polygon(new[]
{
    new[]
    {
        new MapPath(-122.421, 37.781),
        new MapPath(-122.42, 37.781),
        new MapPath(-122.42, 37.782)
        // ...
    }
});

// ArcGIS: new ShadowCastAnalysis({ ... }). GeoBlazor: the same constructor with named parameters.
var analysis = new ShadowCastAnalysis(
    date: new DateTime(2026, 3, 1),
    startTimeOfDay: 10 * 3600 * 1000, // 10AM in milliseconds
    endTimeOfDay: 16 * 3600 * 1000,   // 4PM in milliseconds
    mode: ShadowCastMode.TotalDuration,
    visualizeSunlight: true,
    geometry: projectArea,
    totalDurationOptions: new TotalDurationOptions(
        Mode: ShadowCastTotalDurationMode.Continuous,
        ColorStops:
        [
            new ColorStop(value: 0, color: new MapColor(255, 255, 255, 0)),
            new ColorStop(value: 2 * 3600 * 1000, color: new MapColor(255, 198, 87, 0.5)),
            new ColorStop(value: 4 * 3600 * 1000, color: new MapColor(84, 176, 74, 0.85))
        ]
    ),
    utcOffset: -8 // Pacific Standard Time
);

await view.Analyses.Add(analysis);
```

## Get duration at screen point

<!-- key: dymaptic.GeoBlazor.Components.ShadowCastAnalysis#class:ShadowCastAnalysis#2 hash: 2652ec98f2d643fc -->

```csharp
// ArcGIS: view.whenAnalysisView(analysis). GeoBlazor: WhenAnalysisView returns the view.
ShadowCastAnalysisView3D? analysisView = await view.WhenAnalysisView(analysis);

// Get the sunlight duration at a screen point (in milliseconds, or negative if outside the project area).
double? duration = await analysisView.GetDurationAtScreen(new ScreenPoint(X: 100, Y: 200));
```
