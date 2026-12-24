## Popup content from an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.ExpressionContent#class:ExpressionContent#1 hash: 4beb637e6d10b2e8 -->

```csharp
// ArcGIS: content: [{ type: "expression", expressionInfo: { expression } }].
// GeoBlazor: the template takes one PopupTemplateContent, built from an ExpressionContent.
var template = new PopupTemplate(
    title: "Educational Attainment",
    content: PopupTemplateContent.FromContent(new ExpressionContent(
        new ElementExpressionInfo(
            Expression: """
                var attributes = {
                  "No School": $feature.no_school + $feature.some_primary,
                  "College": $feature.associates + $feature.bachelors + $feature.masters
                };
                return { attributes: attributes };
                """,
            Title: "Educational Attainment"))));

layer.PopupTemplate = template;
```
