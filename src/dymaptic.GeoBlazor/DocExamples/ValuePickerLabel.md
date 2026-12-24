## Value picker with a label component

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerLabel#class:ValuePickerLabel#1 hash: 2e4ecce828dd9fdc -->

```razor
@* ArcGIS: new ValuePicker({ component: new ValuePickerLabel({ items }), values: ["res"] }).
   GeoBlazor's ValuePickerLegacyWidget takes the label as its Component and the selection as Values. *@
<ValuePickerLegacyWidget Component="_label" Values="_values" />

@code {
    private readonly ValuePickerLabel _label = new()
    {
        Items =
        [
            new LabelItem(value: "ind", label: "Industrial"),
            new LabelItem(value: "res", label: "Residential"),
            new LabelItem(value: "com", label: "Commercial")
        ]
    };

    private readonly IReadOnlyList<string> _values = ["res"];
}
```

## Value picker with a zip code label component

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerLabel#property:Items#1 hash: 35a93fc5aa4406cd -->

```csharp
// Each item pairs the value the picker returns with the label a reader sees.
var label = new ValuePickerLabel
{
    Items =
    [
        new LabelItem(value: "90606", label: "Whittier, CA (90606)"),
        new LabelItem(value: "76001", label: "Arlington, TX (76001)"),
        new LabelItem(value: "92335", label: "Fontana, CA (92335)")
    ]
};

// ArcGIS: new ValuePicker({ component: label, values: ["90606"] }).
var valuePicker = new ValuePickerLegacyWidget(component: label, values: ["90606"]);
```
