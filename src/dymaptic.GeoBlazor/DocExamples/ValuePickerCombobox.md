## Create value picker with combobox

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerCombobox#class:ValuePickerCombobox#1 hash: 318393fa8d3cf8c5 -->

```razor
@* Create a ValuePicker widget with a combobox component *@
<ValuePicker>
    <ValuePickerCombobox Placeholder="Pick Zoning Type">
        <ComboboxItem Value="ind" Label="Industrial" />
        <ComboboxItem Value="res" Label="Residential" />
        <ComboboxItem Value="com" Label="Commercial" />
    </ValuePickerCombobox>
</ValuePicker>
```

## Combobox items

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerCombobox#property:Items#1 hash: 23e9a3f3c3298c4d -->

```razor
@* Create a ValuePicker with zip code items *@
<ValuePicker>
    <ValuePickerCombobox Placeholder="Pick a Zip Code">
        <ComboboxItem Value="90606" Label="Whittier, CA (90606)" />
        <ComboboxItem Value="76001" Label="Arlington, TX (76001)" />
        <ComboboxItem Value="92335" Label="Fontana, CA (92335)" />
    </ValuePickerCombobox>
</ValuePicker>
```
