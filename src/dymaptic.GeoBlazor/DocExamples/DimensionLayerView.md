## The layer view for a dimension layer

<!-- key: dymaptic.GeoBlazor.Components.DimensionLayerView#class:DimensionLayerView#1 hash: 8f635299b38473bb -->

```csharp
// ArcGIS: view.map.add(dimensionLayer) then view.whenLayerView(dimensionLayer).
// GeoBlazor renders the layer as a child of Map and awaits WhenLayerView for its view.
var dimensionLayer = new DimensionLayer();

LayerView? layerView = await mapView.WhenLayerView(dimensionLayer);

// WhenLayerView answers with the general view type, so the dimension layer's own view is the cast.
DimensionLayerView? dimensionLayerView = layerView as DimensionLayerView;
```

## Cancel a dimension creation

<!-- key: dymaptic.GeoBlazor.Components.DimensionLayerView#parameter:CreateLengthDimensions.Options#1 hash: bb279da2432517c7 -->

```csharp
// ArcGIS passes an AbortController signal. GeoBlazor takes a CancellationToken.
using var cancellation = new CancellationTokenSource();

try
{
    await dimensionLayerView.CreateLengthDimensions(cancellation.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Creation operation was canceled.");
}
```

## Cancel a dimension placement

<!-- key: dymaptic.GeoBlazor.Components.DimensionLayerView#parameter:Place.Options#1 hash: d9ae2fd650258f1c -->

```csharp
// ArcGIS passes an AbortController signal to place(). GeoBlazor takes a CancellationToken.
using var cancellation = new CancellationTokenSource();

try
{
    await dimensionLayerView.Place(cancellation.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Placement operation was canceled.");
}
```

## The result for a known dimension

<!-- key: dymaptic.GeoBlazor.Components.DimensionLayerView#property:Results#1 hash: 14d964c71aa0dc4d -->

```csharp
// ArcGIS: dimensionLayerView.results.find((result) => result.dimension === dimensionObject).
// GeoBlazor compares the same dimension objects.
IReadOnlyList<LengthDimensionResult>? results = await dimensionLayerView.GetResults();
LengthDimensionResult? result = results?.FirstOrDefault(r => r.Dimension == dimension);
```
