## Signal

<!-- key: dymaptic.GeoBlazor.Options.AbortOptions#property:Signal#1 hash: a9666e580e9d6b9d -->

```csharp
// ArcGIS passes an AbortController's signal into esriRequest. GeoBlazor takes a CancellationToken instead.
using var cancellation = new CancellationTokenSource();

// Canceling the source aborts the running call.
Polygon? buffer = await BufferOperator.Execute(polygon, 1000, cancellationToken: cancellation.Token);
```
