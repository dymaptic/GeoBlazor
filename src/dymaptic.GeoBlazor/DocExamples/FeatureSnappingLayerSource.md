## Enable feature snapping on a layer

<!-- key: dymaptic.GeoBlazor.Model.FeatureSnappingLayerSource#class:FeatureSnappingLayerSource#1 hash: ecfaa87803e1573a -->

```razor
@* ArcGIS: snappingOptions.featureSources = [{ layer, enabled: true }].
   GeoBlazor: FeatureSources holds the same list on a child SnappingOptions component. *@
<SketchWidget Layer="_graphicsLayer">
    <SnappingOptions Enabled="true"
                     FeatureEnabled="true"
                     FeatureSources="@([new FeatureSnappingLayerSource(Enabled: true, Layer: _graphicsLayer)])" />
</SketchWidget>

@code {
    private readonly GraphicsLayer _graphicsLayer = new() { Title = "Sketch layer" };
}
```
