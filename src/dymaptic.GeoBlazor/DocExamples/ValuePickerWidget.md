## Next

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerWidget#method:Next#1 hash: 0811480f341c9ae2 -->

```razor
@* The picker's steps come from its slider child; Next moves the current value by one step. *@
<ValuePickerWidget @ref="valuePicker">
    <ValuePickerSlider Min="1" Max="5" Steps="@(new double[] { 1, 2, 3, 4, 5 })" />
</ValuePickerWidget>

@code {
    private ValuePickerWidget? valuePicker;

    private Task NextAsync() => valuePicker!.Next();
}
```

## Play

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerWidget#method:Play#1 hash: 8582c688a4e0c13e -->

```razor
@* A looping picker that walks 1, 2, 3, then starts over. The widget reports every step through OnPropertyChange. *@
<ValuePickerWidget @ref="valuePicker" Loop="true" OnPropertyChange="OnPropertyChange">
    <ValuePickerSlider Min="1" Max="3" Steps="@(new double[] { 1, 2, 3 })" />
</ValuePickerWidget>

@code {
    private ValuePickerWidget? valuePicker;

    private void OnPropertyChange(ArcgisValuePickerCustomElementPropertyChangeEvent change)
    {
        Console.WriteLine(change.Name);
    }

    private Task PlayAsync() => valuePicker!.Play();
}
```

## Previous

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerWidget#method:Previous#1 hash: 1a27e5a874f1ad75 -->

```razor
<ValuePickerWidget @ref="valuePicker">
    <ValuePickerSlider Min="1" Max="5" Steps="@(new double[] { 1, 2, 3, 4, 5 })" />
</ValuePickerWidget>

@code {
    private ValuePickerWidget? valuePicker;

    private Task PreviousAsync() => valuePicker!.Previous();
}
```
