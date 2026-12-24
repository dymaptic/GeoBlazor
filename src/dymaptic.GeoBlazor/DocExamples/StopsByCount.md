## Time slider with evenly-spaced stops

<!-- key: dymaptic.GeoBlazor.Components.StopsByCount#class:StopsByCount#1 hash: ecd80807a2d507f6 -->

```razor
@* Add ten evenly spaced stops across the time extent *@
<TimeSliderWidget FullTimeExtent="@_fullExtent" TimeExtent="@_currentExtent">
    <StopsByCount Count="10" />
</TimeSliderWidget>

@code {
    private readonly TimeExtent _fullExtent = new(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2004, 3, 19)
    );

    private readonly TimeExtent _currentExtent = new(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2000, 4, 8)
    );
}
```
