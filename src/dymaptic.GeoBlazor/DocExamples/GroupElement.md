## Group element in a form template

<!-- key: dymaptic.GeoBlazor.Components.GroupElement#class:GroupElement#1 hash: 92c8f5bce6f78eee -->

```csharp
// ArcGIS autocasts the nested `input` object to a DateTimePickerInput; GeoBlazor builds it directly.
// The ArcGIS `editable: false` flag is an editable expression in GeoBlazor.
var fieldElement1 = new FieldElement(fieldName: "inspector", label: "Inspector name");

var fieldElement2 = new FieldElement(
    fieldName: "inspdate",
    label: "Inspection date",
    description: "Date inspection was handled",
    input: new DateTimePickerInput(
        includeTime: true,
        min: DateTimeOffset.FromUnixTimeMilliseconds(1547678342000).DateTime,
        max: DateTimeOffset.FromUnixTimeMilliseconds(1610836742000).DateTime));

var fieldElement3 = new FieldElement(
    fieldName: "placename",
    label: "Business name",
    editableExpression: "false");

var groupElement = new GroupElement(
    label: "Business contact information",
    description: "Enter the business contact name",
    elements: [fieldElement1, fieldElement2, fieldElement3]);

// The group element goes into the form template the same way.
var formTemplate = new FormTemplate(
    title: "Inspector report",
    description: "Enter all relevant information below",
    elements: [groupElement]);
```
