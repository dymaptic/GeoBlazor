## 3D labels from an expression

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LabelSymbol3D#class:LabelSymbol3D#1 hash: 7bc96e021ef9cb96 -->

```razor
@* The label class holds the expression and the 3D symbol. Text size is in points. *@
<FeatureLayer Url="https://url.to.service" LabelsVisible="true">
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.COUNTY" />
        <LabelSymbol3D>
            <TextSymbol3DLayer Size="12">
                <Symbol3DMaterial Color="@(new MapColor(49, 163, 84))" />
            </TextSymbol3DLayer>
        </LabelSymbol3D>
    </LabelClass>
</FeatureLayer>
```

## Callout line

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LabelSymbol3D#property:Callout#1 hash: 673c9d76ef1cee5b -->

```razor
@* The callout draws a line from the label back to the feature. *@
<LabelSymbol3D>
    <TextSymbol3DLayer Size="10" />
    <LineCallout3D Size="1.5" Color="@(new MapColor(150, 150, 150))">
        <LineCallout3DBorder Color="@(new MapColor(50, 50, 50))" />
    </LineCallout3D>
</LabelSymbol3D>
```

## Vertical offset

<!-- key: dymaptic.GeoBlazor.Components.Symbols.LabelSymbol3D#property:VerticalOffset#1 hash: e3dedd63e558580e -->

```razor
@* screenLength is in pixels; the world lengths clamp the offset as the scene zooms. *@
<LabelSymbol3D VerticalOffset="@(new Symbol3DVerticalOffset(screenLength: 40, maxWorldLength: 100, minWorldLength: 20))">
    <TextSymbol3DLayer Size="10" />
</LabelSymbol3D>
```
