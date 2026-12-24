## Dimension layer from an analysis

<!-- key: dymaptic.GeoBlazor.Components.Layers.DimensionLayer#class:DimensionLayer#1 hash: bed26231b00cb618 -->

```csharp
// ArcGIS: new DimensionLayer({ source: dimensionAnalysis, style: new DimensionSimpleStyle(…) }).
var dimensionLayer = new DimensionLayer
{
    Source = new DimensionAnalysis
    {
        Dimensions =
        [
            new LengthDimension
            {
                StartPoint = new Point(longitude: -117.1957, latitude: 34.0561),
                EndPoint = new Point(longitude: -117.1850, latitude: 34.0561)
            }
        ]
    },
    Style = new DimensionSimpleStyle { Color = new MapColor("white") }
};
```

## Dimension layer results

<!-- key: dymaptic.GeoBlazor.Components.Layers.DimensionLayer#class:DimensionLayer#2 hash: 6f9da6f126a37561 -->

```csharp
// ArcGIS: view.whenLayerView(layer).then(layerView => layerView.results).
// GeoBlazor awaits the same lookup and the same results getter.
DimensionLayerView? layerView = await view.WhenLayerView(dimensionLayer);

IReadOnlyList<LengthDimensionResult>? results = await layerView?.GetResults();
```

## Interactive dimension placement

<!-- key: dymaptic.GeoBlazor.Components.Layers.DimensionLayer#class:DimensionLayer#3 hash: a7e5f40e8a704ed2 -->

```csharp
DimensionLayerView? layerView = await view.WhenLayerView(dimensionLayer);

if (layerView is null)
{
    return;
}

// Existing length dimensions become selectable and editable on the map.
layerView.Interactive = true;
await layerView.SetInteractive(true);

// GeoBlazor's Place takes a cancellation token where ArcGIS takes an AbortSignal.
using CancellationTokenSource cancellation = new();
DimensionPlacementResult? placement = await layerView.Place(cancellation.Token);
Console.WriteLine(placement);

// Canceling the token aborts the placement, the same way abortController.abort() does.
await cancellation.CancelAsync();
```

## Layer opacity

<!-- key: dymaptic.GeoBlazor.Components.Layers.DimensionLayer#property:Opacity#1 hash: 622f911460624e11 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// Half transparent. ArcGIS: layer.opacity = 0.5.
layer.Opacity = 0.5;
await layer.SetOpacity(0.5);
```
