## Arcade context from the view

<!-- key: dymaptic.GeoBlazor.Model.ExecuteContext#class:ExecuteContext#1 hash: 12f910a6df1f8b1a -->

```csharp
// ArcGIS: executor.executeAsync({ "$feature": feature }, { spatialReference, timeZone }). GeoBlazor: the same
// context, which arrives in C# as the second argument of the ArcadeExecutor's ExecuteFunctionAsync delegate.
ExecuteContext context = new()
{
    SpatialReference = await mapView.GetSpatialReference(),
    TimeZone = mapView.TimeZone
};
```

## Arcade context with no spatial reference

<!-- key: dymaptic.GeoBlazor.Model.ExecuteContext#class:ExecuteContext#3 hash: cd07e2e7d2e3f5f8 -->

```csharp
// ArcGIS: executor.executeAsync({ "$feature": feature }) passes no context, so the input feature's geometry is
// expected to be Web Mercator. GeoBlazor's ExecuteContext is nullable for the same reason.
ExecuteContext? context = null;
```

## Arcade context from the layer

<!-- key: dymaptic.GeoBlazor.Model.ExecuteContext#class:ExecuteContext#2 hash: e1b092c1ce14b2d6 -->

```csharp
// ArcGIS: { spatialReference: layer.spatialReference } — the feature's geometry is expected in the layer's
// spatial reference. GeoBlazor: the same context, built from the layer component.
ExecuteContext context = new() { SpatialReference = featureLayer.SpatialReference };
```
