## Visibility expression on a form element

<!-- key: dymaptic.GeoBlazor.Components.IElement#property:VisibilityExpression#1 hash: 08c4d38753d801a6 -->

```csharp
// ArcGIS: a FormTemplate with an ExpressionInfo, and a FieldElement that names it in
// visibilityExpression. GeoBlazor uses the same two pieces.
var expression = new FormExpressionInfo(name: "alwaysHidden", expression: "false");

var fieldElement = new FieldElement(
    fieldName: "inspemail",
    label: "Email address",
    visibilityExpression: "alwaysHidden");

var formTemplate = new FormTemplate
{
    ExpressionInfos = [expression],
    Elements = [fieldElement]
};
```
