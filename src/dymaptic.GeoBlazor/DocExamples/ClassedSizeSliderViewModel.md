## Classed size breaks

<!-- key: dymaptic.GeoBlazor.Components.ClassedSizeSliderViewModel#property:Breaks#1 hash: 3eb3673645ca5ca4 -->

```csharp
// Each break maps a value range to the symbol size used within it. The list is set on the slider's
// view model.
var viewModel = new ClassedSizeSliderViewModel
{
    Breaks =
    [
        new SizeBreak(min: 0, max: 20, size: 6),
        new SizeBreak(min: 20, max: 40, size: 12),
        new SizeBreak(min: 40, max: 60, size: 24),
        new SizeBreak(min: 60, max: 80, size: 48)
    ]
};
```
