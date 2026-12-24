## Stops from a size renderer

<!-- key: dymaptic.GeoBlazor.Components.BinaryColorSizeSliderViewModel#property:Stops#1 hash: 33366d8d8e9479d7 -->

```csharp
// ArcGIS fills the stops from sizeRendererCreator's response. GeoBlazor takes the stops you author on
// the slider's view model; they are the same stops a size visual variable holds.
var viewModel = new BinaryColorSizeSliderViewModel
{
    Stops =
    [
        new SizeStop { Value = 0, Size = new Dimension(4) },
        new SizeStop { Value = 50, Size = new Dimension(20) },
        new SizeStop { Value = 100, Size = new Dimension(40) }
    ]
};
```
