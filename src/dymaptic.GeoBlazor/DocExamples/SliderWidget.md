## Active value change

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#event:ActiveValueChange#1 hash: cf0c476c1233ab36 -->

```razor
@* ArcGIS listens for arcgisActiveValueChange. GeoBlazor exposes the same event; ActiveValue is undefined,
   a thumb value, or "all" for a range. *@
<SliderWidget @ref="slider" Values="@(new double[] { 50 })" OnActiveValueChange="RenderActive" />

@code {
    private SliderWidget? slider;
    private string _status = "";

    private void RenderActive()
    {
        _status = slider?.ActiveValue switch
        {
            "all" => "Editing range",
            null => "No active thumb",
            var active => $"Editing value: {active}"
        };
    }
}
```

## Change

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#event:Change#1 hash: 2fa8d1494c1b986b -->

```razor
@* The popover label is rebuilt whenever the committed value changes. *@
<SliderWidget Values="@(new double[] { 50 })"
              PopoverPlacement="End"
              PopoverLabel="@CostLabel"
              OnChange="Recalculate" />

@code {
    private string CostLabel => $"Cost estimate {_cost:C} at {_value:N0} percent";

    private void Recalculate()
    {
        // The change event carries no values; read them from the widget.
        _value = slider.Values?[0] ?? 0;
        _cost = (_value / 100) * 800 * 365 * 12.5;
    }
}
```

## Input

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#event:Input#1 hash: c28c936936ae29d7 -->

```csharp
// While the user drags, filter the layer by the slider value.
slider.OnInput = () =>
{
    double value = slider.Values?[0] ?? 0;

    layer.FeatureEffect = new FeatureEffect
    {
        Filter = new FeatureFilter { Where = $"FIELD <= {value}" },
        IncludedEffect = "bloom(1.4, 0.2px, 0.1)",
        ExcludedEffect = "opacity(20%) grayscale(100%)"
    };

    return Task.CompletedTask;
};
```

## Range change

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#event:RangeChange#1 hash: 568790ccdec87fb2 -->

```csharp
// Keep the stored value inside the slider's editable range after the range changes.
slider.OnRangeChange = () =>
{
    double current = slider.Values?[0] ?? slider.Min ?? 0;
    double next = Math.Min(slider.Max ?? 100, Math.Max(slider.Min ?? 0, current));

    if (next != current)
    {
        slider.Values = [next];
    }

    return Task.CompletedTask;
};
```

## Full range with a narrower thumb range

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#property:FullRangeMax#1 hash: 67810dac5a741332 -->

```razor
@* The track runs 0 to 100, while the thumb only moves between 25 and 75. *@
<SliderWidget FullRangeMin="0" FullRangeMax="100" Min="25" Max="75" Values="@(new double[] { 50 })" />
```

## Label formatter

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#property:LabelFormatter#1 hash: 3c1d82d5e56bddea -->

```csharp
// Thousands read as "K" and millions as "M"; the range ends read as "start" and "end".
slider.OnLabelFormatFunction = value =>
    Math.Abs(value) switch
    {
        >= 1_000_000 => $"{value / 1_000_000} M",
        >= 1_000 => $"{value / 1_000} K",
        _ => value.ToString(CultureInfo.CurrentCulture)
    };
```

## Popover placement

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#property:PopoverPlacement#1 hash: 3a6b9efe25533bcd -->

```razor
@* The popover opens at the end of the slider, past the last thumb. *@
<SliderWidget PopoverPlacement="End" PopoverLabel="Cost estimate" />
```

## Precision

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#property:Precision#1 hash: 9e46aa3fcf9beab6 -->

```razor
@* The thumb label shows 50.43, while the stored value keeps all four decimals. *@
<SliderWidget Min="0" Max="100" Precision="4" Values="@(new double[] { 50.4331 })" />
```

## Steps

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#property:Steps#1 hash: 71c8feed8643d181 -->

```razor
@* The thumb snaps to every value evenly divisible by 0.5 between 0 and 10. *@
<SliderWidget Min="0" Max="10" Steps="@(new double[] { 0.5 })" Values="@(new double[] { 5 })" />
```

## Steps as a list

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliderWidget#property:Steps#2 hash: aa3754f441997729 -->

```razor
@* The thumb snaps to the given values only. *@
<SliderWidget Min="0" Max="10" Steps="@(new double[] { 2, 4, 6, 8 })" Values="@(new double[] { 4 })" />
```
