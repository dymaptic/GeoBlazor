## Read the results of an applyEdits call

<!-- key: dymaptic.GeoBlazor.Components.EditResultsObject#class:EditResultsObject#1 hash: 94f6600a0ebfec3d -->

```csharp
// ArcGIS returns editResults for a knowledge graph applyEdits call: one entry per edited type, each
// holding the adds, updates and deletes with their per-object errors. GeoBlazor exposes the same parts.
foreach (EditResultsObject result in applyEditsResult.EditResults ?? [])
{
    Console.WriteLine($"{result.TypeName}: {result.Adds?.Count} added, "
        + $"{result.Deletes?.Count} deleted, {result.Updates?.Count} updated");
}
```
