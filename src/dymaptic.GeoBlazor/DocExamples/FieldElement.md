## Field elements in a form template

<!-- key: dymaptic.GeoBlazor.Components.FieldElement#class:FieldElement#1 hash: 9fbabc6f2a82e8a2 -->

```razor
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/ServiceRequest/FeatureServer/0">
    <FormTemplate Title="Inspector report" Description="Enter all relevant information below">
        <FieldElement FieldName="inspector" Label="Inspector name" />
        <FieldElement FieldName="inspdate" Label="Inspection date"
                      Description="Date inspection was handled" />
        <FieldElement FieldName="placename" Label="Business name" EditableExpression="editing-disabled" />
        <FieldElement FieldName="floodinsur" Label="Flood insurance" />
        @* The editable expression must resolve to true for the field to stay editable. *@
        <FormExpressionInfo Name="editing-disabled" Expression="false"
                            ReturnType="FormExpressionReturnType.Boolean" />
    </FormTemplate>
</FeatureLayer>
```

## Require a field conditionally

<!-- key: dymaptic.GeoBlazor.Components.FieldElement#property:RequiredExpression#1 hash: 8f96f92efa54edb1 -->

```csharp
await layer.SetFormTemplate(new FormTemplate(
    elements:
    [
        new FieldElement(fieldName: "diameter",
            requiredExpression: "tree-dbh",
            editableExpression: "editable")
    ],
    expressionInfos:
    [
        new FormExpressionInfo("$feature.inspectionStatus == 'Complete'", "tree-dbh",
            returnType: FormExpressionReturnType.Boolean,
            title: "Tree DBH"),
        new FormExpressionInfo("true", "editable", returnType: FormExpressionReturnType.Boolean)
    ]));
```

## Require a field always

<!-- key: dymaptic.GeoBlazor.Components.FieldElement#property:RequiredExpression#2 hash: c2521977fe2f9ee2 -->

```razor
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/ServiceRequest/FeatureServer/0">
    @* An expression that always returns true makes the field required while editing. *@
    <FormTemplate Title="Tree survey">
        <FieldElement FieldName="diameter" RequiredExpression="always-required" EditableExpression="editable" />
        <FormExpressionInfo Name="always-required" Expression="true"
                            ReturnType="FormExpressionReturnType.Boolean" />
        <FormExpressionInfo Name="editable" Expression="true"
                            ReturnType="FormExpressionReturnType.Boolean" />
    </FormTemplate>
</FeatureLayer>
```

## Calculate a field value

<!-- key: dymaptic.GeoBlazor.Components.FieldElement#property:ValueExpression#1 hash: da6e4f9271312636 -->

```razor
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/ServiceRequest/FeatureServer/0">
    @* valueExpression only applies while the element is not editable. *@
    <FormTemplate Title="Tree survey">
        <FieldElement FieldName="diameter"
                      ValueExpression="tree-dbh"
                      EditableExpression="not-editable" />
        <FormExpressionInfo Name="tree-dbh" Title="Tree DBH"
                            Expression="Round(DefaultValue($feature.circumference, 0) / PI, 1)"
                            ReturnType="FormExpressionReturnType.Boolean" />
        <FormExpressionInfo Name="not-editable" Expression="false"
                            ReturnType="FormExpressionReturnType.Boolean" />
    </FormTemplate>
</FeatureLayer>
```
