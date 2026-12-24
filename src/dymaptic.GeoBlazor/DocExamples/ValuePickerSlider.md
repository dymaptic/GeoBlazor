## Value picker with percentage slider

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#class:ValuePickerSlider#1 hash: 247552c5c073742f -->

```razor
@* The LabelFormatFunction is set via OnLabelFormatFunction parameter with a C# expression. *@
<ValuePickerLegacyWidget Values="@(["50"])">
    <ValuePickerSlider Min="0" Max="100"
                      Steps="@([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])"
                      MinorTicks="@([5, 15, 25, 35, 45, 55, 65, 75, 85, 95])"
                      MajorTicks="@([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])"
                      Labels="@([0, 20, 40, 60, 80, 100])"
                      OnLabelFormatFunction="@(value => $"{value}%")" />
</ValuePickerLegacyWidget>
```

## Label format function

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#property:LabelFormatFunction#1 hash: f7f43e1cae7a5343 -->

```razor
@* Format labels as localized distances. The JS Intl.NumberFormat is replaced by .NET NumberFormatInfo. *@
<ValuePickerLegacyWidget Values="@(["0"])">
    <ValuePickerSlider Min="0" Max="100"
                      Steps="@_steps"
                      Labels="@_steps"
                      OnLabelFormatFunction="@(value => $"{value:N0} km")" />
</ValuePickerLegacyWidget>

@code {
    private readonly double[] _steps = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
}
```

## Labels at intervals

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#property:Labels#1 hash: f4663464821548bd -->

```razor
@* Steps are at every 10% but labels are spaced every 20%. *@
<ValuePickerLegacyWidget Values="@(["0"])">
    <ValuePickerSlider Min="0" Max="100"
                      Steps="@([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])"
                      Labels="@([0, 20, 40, 60, 80, 100])"
                      OnLabelFormatFunction="@(value => $"{value}%")" />
</ValuePickerLegacyWidget>
```

## Major ticks

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#property:MajorTicks#1 hash: d7e4a3ce181d3820 -->

```razor
<ValuePickerLegacyWidget Values="@(["0"])">
    <ValuePickerSlider Min="0" Max="100"
                      Steps="@([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])"
                      MinorTicks="@([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])"
                      MajorTicks="@([0, 20, 40, 60, 80, 100])" />
</ValuePickerLegacyWidget>
```

## Minor ticks

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#property:MinorTicks#1 hash: 37bc4753395e3a3c -->

```razor
<ValuePickerLegacyWidget Values="@(["0"])">
    <ValuePickerSlider Min="0" Max="100"
                      Steps="@([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])"
                      MinorTicks="@([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])" />
</ValuePickerLegacyWidget>
```

## Reversed slider

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#property:Reversed#1 hash: 9d8125c85d7423ea -->

```razor
@* A horizontal ValuePicker with slider values in descending order. *@
<ValuePickerLegacyWidget Layout="horizontal" Values="@(["0"])">
    <ValuePickerSlider Min="0" Max="100" Reversed="true" />
</ValuePickerLegacyWidget>
```

## Date range steps

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#property:Steps#1 hash: ccd8aa6bb3f794b3 -->

```csharp
// ArcGIS: steps as epoch milliseconds. GeoBlazor: steps as doubles, where date values are converted to Ticks.
var dates = new[]
{
    new DateTime(1600, 1, 1),
    new DateTime(1700, 1, 1),
    new DateTime(1800, 1, 1),
    new DateTime(1900, 1, 1)
};

var valuePicker = new ValuePickerLegacyWidget(
    values: [dates[0].Ticks.ToString()],
    component: new ValuePickerSlider(
        min: dates[0].Ticks,
        max: dates[^1].Ticks,
        steps: dates.Select(d => (double)d.Ticks).ToArray(),
        labels: dates.Select(d => (double)d.Ticks).ToArray(),
        onLabelFormatFunction: ticks => new DateTime((long)ticks).ToShortDateString()
    )
);
```

## Visible elements

<!-- key: dymaptic.GeoBlazor.Components.ValuePickerSlider#property:VisibleElements#1 hash: b9a4eaf866fa0a99 -->

```razor
<ValuePickerLegacyWidget Values="@(["0"])">
    <ValuePickerSlider Min="0" Max="100">
        <ValuePickerSliderVisibleElements ThumbTooltip="true" />
    </ValuePickerSlider>
</ValuePickerLegacyWidget>
```
