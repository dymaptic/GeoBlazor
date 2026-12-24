## Reject an expression that needs async execution

<!-- key: dymaptic.GeoBlazor.Components.ArcadeExecutor#class:ArcadeExecutor#3 hash: 914ac973cf7b9ff5 -->

```csharp
// ArcGIS: if (syncExecutor.isAsync) throw … . GeoBlazor exposes the same flag on the executor.
if (executor.IsAsync == true)
{
    throw new InvalidOperationException("Invalid expression. Expression should not use FeatureSet functions.");
}

// Ensures the data values the expression reads are available when it executes.
await layer.SetOutFields(executor.FieldsUsed);
```
