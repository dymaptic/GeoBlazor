## Form for a layer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureFormWidget#property:Layer#1 hash: 046fa8c2c5287f84 -->

```razor
@* ArcGIS: new FeatureForm({ container, layer }). GeoBlazor binds the form to the layer's Id and
   renders into a container of its own. *@
<FeatureFormWidget LayerId="@featureLayer.Id" GroupDisplay="GroupDisplay.All">
```

## Form template with grouped fields

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureFormWidget#property:FormTemplate#1 hash: 38e8272c1031d628 -->

```razor
@* ArcGIS: formTemplate = new FormTemplate({ title, description, elements }). GeoBlazor nests the same
   template as a child component, with elements as its children. *@
<FeatureFormWidget LayerId="@featureLayer.Id" GroupDisplay="GroupDisplay.Sequential">
    <FormTemplate Title="Inspector report" Description="Enter all relevant information below">
        <GroupElement Label="Inspection">
            <FieldElement FieldName="Inspector" Label="Inspector name" />
            <FieldElement FieldName="InspectionDate" Label="Inspection date" />
        </GroupElement>
    </FormTemplate>
</FeatureFormWidget>
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureFormWidget#property:HeadingLevel#1 hash: 99250a7086d2c6a6 -->

```razor
@* The form title renders as an h3, and group element labels as an h4 under it. *@
<FeatureFormWidget LayerId="@featureLayer.Id" HeadingLevel="HeadingLevel.H3" />
```
