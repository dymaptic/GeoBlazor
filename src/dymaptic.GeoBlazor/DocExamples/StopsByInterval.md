## Yearly intervals on TimeSlider

<!-- key: dymaptic.GeoBlazor.Components.StopsByInterval#class:StopsByInterval#1 hash: bea5491e7425ba73 -->

```razor
<TimeSliderWidget FullTimeExtent="@_fullTimeExtent"
                  TimeExtent="@_timeExtent">
    <StopsByInterval>
        <TimeInterval Unit="TemporalTime.Years" Value="1" />
    </StopsByInterval>
</TimeSliderWidget>

@code {
    private readonly TimeExtent _fullTimeExtent = new(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2015, 3, 19));
    
    private readonly TimeExtent _timeExtent = new(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2001, 1, 1));
}
```
