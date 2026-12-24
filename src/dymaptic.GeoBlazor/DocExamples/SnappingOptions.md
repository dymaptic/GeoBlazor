## Sketch widget with feature snapping

<!-- key: dymaptic.GeoBlazor.Components.SnappingOptions#class:SnappingOptions#1 hash: 2ad38fcd645d5c1f -->

```razor
@* Enable feature snapping on a SketchWidget with a specified layer as a feature source *@
<SketchWidget Layer="@_graphicsLayer">
    <SnappingOptions Enabled="true">
        <FeatureSnappingLayerSource Layer="@_graphicsLayer" Enabled="true" />
    </SnappingOptions>
</SketchWidget>

@code {
    private GraphicsLayer _graphicsLayer = new();
}
```

## GridEnabled property

<!-- key: dymaptic.GeoBlazor.Components.SnappingOptions#property:GridEnabled#1 hash: 57620ec7006e2fb3 -->

```csharp
// Enable the grid programmatically in SketchWidget's snapping options
var sketchWidget = new SketchWidget();

var snappingOptions = new SnappingOptions(
    enabled: true,
    gridEnabled: true);

await sketchWidget.SetSnappingOptions(snappingOptions);
```
