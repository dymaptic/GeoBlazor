## Form template with grouped elements

<!-- key: dymaptic.GeoBlazor.Components.FormTemplate#class:FormTemplate#1 hash: 3d1543f1a3dfd906 -->

```csharp
// ArcGIS passes an array of elements to the template. GeoBlazor takes the same tree in the constructor,
// because a GroupElement holds its own children rather than rendering them.
var formTemplate = new FormTemplate(
    title: "Inspector report",
    description: "Enter all relevant information below",
    elements:
    [
        new GroupElement(label: "This is a group",
            elements:
            [
                new FieldElement(fieldName: "inspector", label: "Inspector name"),
                new TextElement(text: "**This text is bold.**", textFormat: TextFormatType.Markdown)
            ])
    ]);

var featureLayer = new FeatureLayer(
    "https://sampleserver6.arcgisonline.com/arcgis/rest/services/ServiceRequest/FeatureServer/0",
    outFields: ["*"],
    formTemplate: formTemplate);
```

## Form template with nested group elements

<!-- key: dymaptic.GeoBlazor.Components.FormTemplate#property:Elements#1 hash: 9ba0e225e848d006 -->

```razor
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/ServiceRequest/FeatureServer/0">
    @* ArcGIS autocasts the nested objects to GroupElement and FieldElement; GeoBlazor renders them as components. *@
    <FormTemplate Title="Damage assessments" Description="Provide information for insurance">
        <GroupElement Label="Inspector Information" Description="Field inspector information">
            <FieldElement FieldName="inspector" Label="name" />
            <FieldElement FieldName="inspemail" Label="Email address" />
            <FieldElement FieldName="insp_date" Label="Date of inspection" />
        </GroupElement>
    </FormTemplate>
</FeatureLayer>
```
