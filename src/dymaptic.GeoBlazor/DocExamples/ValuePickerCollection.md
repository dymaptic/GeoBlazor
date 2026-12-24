## Value picker with collection

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerCollection#class:ValuePickerCollection#1 hash: a31287bce39cf3e5 -->

```csharp
// ArcGIS: uses a Collection. GeoBlazor: uses IReadOnlyList<object>.
// The reactiveUtils.watch is replaced by an event handler on the ValuePickerLegacyWidget's OnPropertyChange event.
// Values are strings, so we use the first item's string representation.
var collection = new List<object>
{
    new { Name = "Isaac Newton", Dob = new DateTime(1643, 1, 4) },
    new { Name = "Albert Einstein", Dob = new DateTime(1879, 3, 14) },
    new { Name = "Ernest Rutherford", Dob = new DateTime(1871, 8, 20) }
};

var valuePicker = new ValuePickerLegacyWidget(
    values: ["0"],
    component: new ValuePickerCollection(collection: collection)
);
```

## Collection property

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerCollection#property:Collection#1 hash: eeec05a1cf17f568 -->

```razor
<ValuePickerLegacyWidget Values="@(["hybrid"])">
    <ValuePickerCollection Collection="@(new object[] { "hybrid", "oceans", "osm" })" />
</ValuePickerLegacyWidget>
```
