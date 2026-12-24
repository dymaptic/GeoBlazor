## Read the layer summary statistics

<!-- key: dymaptic.GeoBlazor.Model.BuildingSummaryStatistics#class:BuildingSummaryStatistics#1 hash: 5074b31390a5f0cf -->

```csharp
// ArcGIS: buildingLayer.summaryStatistics.load().then(…). GeoBlazor's BuildingSceneLayer loads and
// returns the statistics in one call, so there is no separate load step.
BuildingSummaryStatistics? statistics = await buildingLayer.GetSummaryStatistics();

foreach (BuildingFieldStatistics field in statistics?.Fields ?? [])
{
    Console.WriteLine($"{field.Label}: {field.Min} to {field.Max}");
}
```
