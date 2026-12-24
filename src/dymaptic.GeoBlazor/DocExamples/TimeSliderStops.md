## Continuous sliding (no stops)

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderStops#class:TimeSliderStops#1 hash: 035decbd73df9d80 -->

```csharp
// ArcGIS: viewModel.stops = null. GeoBlazor: SetStops(null) for continuous sliding.
await timeSliderViewModel.SetStops(null);
```

## Stops by interval

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderStops#class:TimeSliderStops#2 hash: d48224e09dc75dba -->

```razor
<TimeSliderViewModel>
    @* Add yearly intervals starting from the beginning of the TimeSlider. *@
    <StopsByInterval>
        <TimeInterval Value="1" Unit="TemporalTime.Years" />
    </StopsByInterval>
</TimeSliderViewModel>
```

## Stops by count

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderStops#class:TimeSliderStops#3 hash: 47dfbfaf71634630 -->

```razor
<TimeSliderViewModel>
    @* Add stops at 15 evenly spaced intervals. *@
    <StopsByCount Count="15" />
</TimeSliderViewModel>
```

## Stops by dates

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderStops#class:TimeSliderStops#4 hash: 054a90c48de5043e -->

```csharp
// Add nine irregular stops at specific dates.
var stops = new[]
{
    new DateTime(2000, 1, 1), new DateTime(2001, 4, 8), new DateTime(2002, 1, 10),
    new DateTime(2004, 1, 8), new DateTime(2004, 3, 19), new DateTime(2005, 8, 5),
    new DateTime(2006, 10, 11), new DateTime(2007, 12, 21), new DateTime(2008, 2, 10)
};

var timeSliderViewModel = new TimeSliderViewModel(
    stops: new StopsByDates(dates: stops)
);
```

## Stops with time extent

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderStops#class:TimeSliderStops#5 hash: 98a63c21041ddb1b -->

```razor
<TimeSliderViewModel>
    @* Add yearly stops from Christmas 2019 to Christmas 2029 only. *@
    <StopsByInterval>
        <TimeInterval Value="1" Unit="TemporalTime.Years" />
        <TimeExtent Start="@(new DateTime(2019, 12, 25))" End="@(new DateTime(2029, 12, 25))" />
    </StopsByInterval>
</TimeSliderViewModel>

@* Or add stops that represent quarters of 2019 only. *@
<TimeSliderViewModel>
    <StopsByCount Count="4">
        <TimeExtent Start="@(new DateTime(2019, 1, 1))" End="@(new DateTime(2020, 1, 1))" />
    </StopsByCount>
</TimeSliderViewModel>
```
