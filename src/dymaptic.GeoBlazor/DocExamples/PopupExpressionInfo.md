## Expression

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupExpressionInfo#property:Expression#1 hash: eae7e16e7a777669 -->

```csharp
// The Arcade expression runs against each feature the popup shows.
expressionInfo.Expression = "Text($feature.Asian / $feature.TOT_POP, '#.#%')";
```

## A field and an expression in one table

<!-- key: dymaptic.GeoBlazor.Components.Popups.PopupExpressionInfo#class:PopupExpressionInfo#1 hash: 9acdf6f8c53179ec -->

```csharp
// The table mixes a plain field with an Arcade expression, which the field name refers to by name.
var popupTemplate = new PopupTemplate
{
    Title = "Population in {NAME}",
    Content = new PopupTemplateContent
    {
        PopupTemplateContentContentCollection =
        [
            new FieldsContent
            {
                FieldInfos =
                [
                    new FieldInfo(FieldName: "POP_2015", Label: "Total population (2015)",
                        Format: new FieldInfoFormat { DigitSeparator = true }),
                    new FieldInfo(FieldName: "expression/per-asian")
                ]
            }
        ]
    },
    ExpressionInfos =
    [
        new PopupExpressionInfo(name: "per-asian",
            expression: "Text($feature.Asian / $feature.TOT_POP, '#.#%')")
    ]
};
```
