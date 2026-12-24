## Configure visible elements

<!-- key: dymaptic.GeoBlazor.Components.SnappingControlsVisibleElements#class:SnappingControlsVisibleElements#1 hash: 0565967f01e9527e -->

```csharp
// Configure which elements are visible in snapping controls
var visibleElements = new SnappingControlsVisibleElements(
    selfEnabledToggle: false,
    gridControlsElements: new GridControlVisibleElements(
        colorSelection: false,
        gridEnabledToggle: false
    )
);
```
