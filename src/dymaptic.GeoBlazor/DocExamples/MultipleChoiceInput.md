## Multiple choice input for a form field

<!-- key: dymaptic.GeoBlazor.Components.MultipleChoiceInput#class:MultipleChoiceInput#1 hash: 20b51698332b0245 -->

```csharp
// ArcGIS: new MultipleChoiceInput({ includeSelectAllChoices, otherChoice, minimumChoices, … }).
// GeoBlazor takes the same parts, with the choices in a typed list.
var multipleChoiceInput = new MultipleChoiceInput(
    includeSelectAllChoices: true,
    otherChoice: new OtherChoice(fieldName: "other", label: "Other", hint: "Provide additional details"),
    minimumChoices: 1,
    maximumChoices: 3,
    choices:
    [
        new Choice(label: "Option 1", value: "option1"),
        new Choice(label: "Option 2", value: "option2"),
        new Choice(label: "Option 3", value: "option3")
    ]);
```
