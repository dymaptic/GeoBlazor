## Tick count mode

<!-- key: dymaptic.GeoBlazor.Components.TickConfig#class:TickConfig#1 hash: 8547689036b6598b -->

```csharp
// Places 25 ticks on the slider track evenly spaced from one another
var tickConfig = new TickConfig(
    mode: TickConfigMode.Count,
    values: [25]
);
```

## Tick percent mode

<!-- key: dymaptic.GeoBlazor.Components.TickConfig#class:TickConfig#2 hash: c179ce68bcfac334 -->

```csharp
// Places ticks spanning the width of the slider at 20% intervals
// This is equivalent to setting mode to Count with values to 5
var tickConfig = new TickConfig(
    mode: TickConfigMode.Percent,
    values: [20]
);
```

## Tick percent array

<!-- key: dymaptic.GeoBlazor.Components.TickConfig#class:TickConfig#3 hash: b1a676f7ef1dbcb5 -->

```csharp
// Places three ticks: at 10%, 50%, and 90% of the slider width
// Because the values are percentages, positions are relative regardless of slider range
var tickConfig = new TickConfig(
    mode: TickConfigMode.Percent,
    values: [10, 50, 90]
);
```

## Tick position mode array

<!-- key: dymaptic.GeoBlazor.Components.TickConfig#class:TickConfig#4 hash: f70332a5060e7cd1 -->

```csharp
// Places 5 ticks at the absolute slider values provided
var tickConfig = new TickConfig(
    mode: TickConfigMode.Position,
    values: [0, 5, 10, 15, 20]
);
```

## Tick position mode single

<!-- key: dymaptic.GeoBlazor.Components.TickConfig#class:TickConfig#5 hash: ba97dc4c12ba7d05 -->

```csharp
// Places a single tick at the slider value of 5
var tickConfig = new TickConfig(
    mode: TickConfigMode.Position,
    values: [5]
);
```

## Multiple tick configurations

<!-- key: dymaptic.GeoBlazor.Components.TickConfig#class:TickConfig#6 hash: 3b2bdba08dc00234 -->

```razor
@* Renders three groups of ticks with different styling and behavior *@
<SliderWidget>
    @* Basic 25 tick marks *@
    <TickConfig Mode="TickConfigMode.Count" Values="@(new double[] { 25 })" />
    
    @* 4 ticks with custom styling via tickCreatedFunction *@
    <TickConfig Mode="TickConfigMode.Percent" 
                Values="@(new double[] { 12.5, 37.5, 62.5, 87.5 })"
                LabelsVisible="true"
                OnTickCreatedFunction="ApplyMediumStyling" />
    
    @* 5 ticks with labels and click handlers *@
    <TickConfig Mode="TickConfigMode.Count"
                Values="@(new double[] { 5 })"
                LabelsVisible="true"
                OnTickCreatedFunction="ApplyLargeStyling" />
</SliderWidget>

@code {
    private async Task ApplyMediumStyling(double value, ElementReference? tickElement, ElementReference? labelElement)
    {
        // Apply custom CSS classes to tick and label elements
        // The tick and label ElementReferences can be used for DOM manipulation
        if (tickElement.HasValue && labelElement.HasValue)
        {
            // Custom styling logic here
        }
    }

    private async Task ApplyLargeStyling(double value, ElementReference? tickElement, ElementReference? labelElement)
    {
        // Apply custom CSS classes and add click event handling
        if (tickElement.HasValue && labelElement.HasValue)
        {
            // Custom styling and event handler logic here
        }
    }
}
```
