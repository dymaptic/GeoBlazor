## Layer info for each editable layer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.EditorWidget#property:LayerInfos#1 hash: 2acf40766747e27b -->

```razor
@* ArcGIS: layerInfos: [{ layer, formTemplate, enabled, addEnabled, … }]. GeoBlazor takes one
   EditorLayerInfo child per layer, with the form template nested inside it. *@
<EditorWidget Position="OverlayPosition.TopRight">
    <EditorLayerInfo LayerId="@featureLayer.Id"
                     Enabled="true"
                     AddEnabled="true"
                     UpdateEnabled="false"
                     DeleteEnabled="false"
                     AttributeUpdatesEnabled="true"
                     GeometryUpdatesEnabled="true"
                     AttachmentsOnCreateEnabled="true"
                     AttachmentsOnUpdateEnabled="true">
        <FormTemplate>
            <FieldElement FieldName="fulladdr" Label="Full Address" />
        </FormTemplate>
    </EditorLayerInfo>
</EditorWidget>
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.EditorWidget#property:HeadingLevel#1 hash: 3c14e835cefc2a9b -->

```razor
@* The widget title renders as an h3. *@
<EditorWidget HeadingLevel="HeadingLevel.H3" />
```

## Snapping without the snapping UI

<!-- key: dymaptic.GeoBlazor.Components.Widgets.EditorWidget#property:SnappingOptions#1 hash: 8fc1c896a1c3a0a0 -->

```razor
@* Snapping is on and takes its sources from the streets layer; the snapping controls themselves are
   hidden with HideSnappingControlsElementsEnabledToggle. *@
<EditorWidget Position="OverlayPosition.TopRight"
              HideSnappingControlsElementsEnabledToggle="true">
    <SnappingOptions Enabled="true" FeatureSources="@_featureSources" />
</EditorWidget>

@code {
    private readonly List<FeatureSnappingLayerSource> _featureSources = [];

    protected override void OnInitialized()
    {
        _featureSources.Add(new FeatureSnappingLayerSource(Layer: streetsLayer));
    }
}
```
