## A single conversion format

<!-- key: dymaptic.GeoBlazor.Components.CoordinateConversionViewModel#property:Conversions#1 hash: 78fc3019f3de4f22 -->

```csharp
// ArcGIS: conversions = ["mgrs"]. GeoBlazor's Conversions holds Conversion objects rather than format names.
await viewModel.AddToConversions(new Conversion(format: "mgrs"));
```

## Override the navigation a widget performs

<!-- key: dymaptic.GeoBlazor.Components.CoordinateConversionViewModel#property:GoToOverride#1 hash: 4f5a523e6428fc50 -->

```csharp
// ArcGIS: search.goToOverride = function(view, goToParams) { goToParams.options = { duration } }.
// GeoBlazor exposes the same override as a delegate on the view model.
viewModel.OnGoToOverride = async (view, goToParameters) =>
{
    goToParameters.Options = new GoToOptions2D { Duration = updatedDuration };
};
```
