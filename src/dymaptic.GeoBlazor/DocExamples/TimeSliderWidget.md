## Actions

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Actions#1 hash: b2bbd5b82a2de214 -->

```csharp
// Each action becomes a button beside the slider; its ActionId names the action in the callback.
timeSlider.Actions =
[
    new ActionButton { ActionId = "quake", Icon = "exclamation-mark-triangle", Title = "Jump to Earthquake" },
    new ActionButton { ActionId = "quake-plus-one-month", Icon = "organization", Title = "One month later" }
];

timeSlider.OnTriggerAction = triggerAction =>
{
    if (triggerAction.Action.ActionId == "quake")
    {
        timeSlider.TimeExtent = new TimeExtent(quake, quake);
    }
};
```

## Disabled

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Disabled#1 hash: 24d51ee840e14d7e -->

```razor
<TimeSliderWidget Disabled="true" />
```

## Effective stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:EffectiveStops#1 hash: 0f526b5ed2927480 -->

```csharp
// effectiveStops is the resolved list of stop dates.
foreach (DateTime stop in timeSlider.EffectiveStops ?? [])
{
    Console.WriteLine(stop);
}
```

## Full time extent

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:FullTimeExtent#1 hash: f4adfd8c997dbc81 -->

```csharp
// ArcGIS waits for the layer, then copies its timeInfo. GeoBlazor sets the same parameters.
await layer.Load();

timeSlider.FullTimeExtent = layer.TimeInfo?.FullTimeExtent;
timeSlider.Stops = new StopsByInterval(interval: layer.TimeInfo?.Interval);
```

## Loop

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Loop#1 hash: f1b3700260c2d6bd -->

```csharp
// Advance every second and restart at the end.
timeSlider.Loop = true;
timeSlider.PlayRate = 1000;

await timeSlider.Play();
```

## Mode

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Mode#1 hash: 3c1721d386fece62 -->

```razor
@* One thumb, cumulative from the start, so every earlier observation stays visible. *@
<TimeSliderWidget Mode="CumulativeFromStart"
                  FullTimeExtent="@(new TimeExtent(new DateTime(2000, 1, 1), new DateTime(2010, 1, 1)))"
                  TimeExtent="@(new TimeExtent(null, new DateTime(2001, 1, 1)))" />
```

## Remove the stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Stops#1 hash: 0fa0bf8bdee1cead -->

```csharp
// A null Stops goes back to automatic stops.
timeSlider.Stops = null;
```

## Yearly stops

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Stops#2 hash: b3fc797c44cd3449 -->

```csharp
// One stop per year, starting from the beginning of the time extent.
timeSlider.Stops = new StopsByInterval(interval: new TimeInterval(TemporalTime.Years, 1));
```

## Stops by count

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Stops#3 hash: 214c69df41c524a7 -->

```csharp
// Fifteen evenly spaced stops.
timeSlider.Stops = new StopsByCount(count: 15);
```

## Stops by dates

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Stops#4 hash: 879e23bae13a3ff0 -->

```csharp
// Nine irregular stops.
timeSlider.Stops = new StopsByDates(
    dates:
    [
        new DateTime(2000, 1, 1), new DateTime(2001, 4, 8), new DateTime(2002, 1, 10),
        new DateTime(2003, 12, 8), new DateTime(2004, 3, 19), new DateTime(2005, 8, 5),
        new DateTime(2006, 10, 11), new DateTime(2007, 12, 21), new DateTime(2008, 2, 10)
    ]);
```

## Stops inside a time extent

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:Stops#5 hash: 63f951f44ea2d6c7 -->

```csharp
// Yearly stops from Christmas 2019 to Christmas 2029 only.
timeSlider.Stops = new StopsByInterval(
    interval: new TimeInterval(TemporalTime.Years, 1),
    timeExtent: new TimeExtent(new DateTime(2019, 12, 25), new DateTime(2029, 12, 25)));

// Or four stops, one per quarter of 2019.
timeSlider.Stops = new StopsByCount(
    count: 4,
    timeExtent: new TimeExtent(new DateTime(2019, 1, 1), new DateTime(2020, 1, 1)));
```

## Tick configs

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:TickConfigs#1 hash: a9f2328bb6516a2a -->

```csharp
// Mode "position" places a tick at each value; the values are epoch milliseconds.
timeSlider.TickConfigs =
[
    new TickConfig
    {
        Mode = TickConfigMode.Position,
        LabelsVisible = true,
        Values =
        [
            1262304000000, 1325376000000, 1388534400000,
            1451606400000, 1514764800000, 1577836800000
        ]
    }
];
```

## Times visible

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TimeSliderWidget#property:TimeVisible#1 hash: 71de44f4e249b2d1 -->

```razor
@* For a short extent it helps to show the time of day on the labels. *@
<TimeSliderWidget Mode="TimeWindow"
                  TimeVisible="true"
                  FullTimeExtent="@(new TimeExtent(new DateTime(2019, 3, 3), new DateTime(2019, 3, 5)))"
                  TimeExtent="@(new TimeExtent(new DateTime(2019, 3, 1), new DateTime(2019, 3, 28)))" />
```
