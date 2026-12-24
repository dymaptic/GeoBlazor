## Color-and-size stops

<!-- key: dymaptic.GeoBlazor.Components.ColorSizeSliderViewModel#property:Stops#1 hash: 2616a562250ef2ba -->

```csharp
// ArcGIS: slider.viewModel.stops = [{ value, color, size }, …]. GeoBlazor's color-and-size view
// model takes the combined ColorSizeStop list in its constructor rather than through a property.
var viewModel = new ColorSizeSliderViewModel(
    stops:
    [
        new ColorSizeStop(value: 25, color: new MapColor("white"), size: 1000),
        new ColorSizeStop(value: 75, color: new MapColor("dodgerblue"), size: 100000)
    ]);
```
