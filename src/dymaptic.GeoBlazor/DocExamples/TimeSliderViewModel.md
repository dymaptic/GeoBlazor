## Time slider widget with view model

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#class:TimeSliderViewModel#1 hash: cf2dc7b9154d5ecf -->

```razor
@* The TimeSlider adds itself to the view's UI; no view.ui.add() call is needed. *@
<MapView>
    <Map />
    <TimeSliderWidget Mode="TimeSliderMode.Instant"
                      FullTimeExtent="@_fullTimeExtent"
                      TimeExtent="@_initialTimeExtent" />
</MapView>

@code {
    private readonly TimeExtent _fullTimeExtent = new(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2010, 1, 1)
    );
    
    private readonly TimeExtent _initialTimeExtent = new(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2000, 1, 1)
    );
}
```

## Trigger action event

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#event:TriggerAction#1 hash: e7ae7f6589db1013 -->

```razor
<TimeSliderWidget OnTriggerActionFunction="@HandleTriggerAction">
    <ActionButton ActionId="full-extent" Icon="content-full" Title="Full Extent" />
</TimeSliderWidget>

@code {
    private TimeSliderWidget? _timeSlider;
    
    private async Task HandleTriggerAction(TimeSliderTriggerActionEvent triggerEvent)
    {
        if (triggerEvent.Action?.ActionId == "full-extent" && _timeSlider is not null)
        {
            await _timeSlider.SetTimeExtent(_timeSlider.FullTimeExtent);
        }
    }
}
```

## Advance to next stop

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#method:Next#1 hash: 75860db86e70bde6 -->

```csharp
var timeSlider = new TimeSliderWidget(
    mode: TimeSliderMode.Instant,
    fullTimeExtent: new TimeExtent(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2010, 1, 1)
    ),
    timeExtent: new TimeExtent(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2000, 1, 1)
    )
);

await timeSlider.Next();
```

## Play animation

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#method:Play#1 hash: b737fadf1261f015 -->

```csharp
// Start animation if not already playing.
TimeSliderState? state = await timeSlider.GetState();
if (state == TimeSliderState.Ready)
{
    await timeSlider.Play();
}
```

## Stop animation

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#method:Stop#1 hash: d492558263f6a2fa -->

```csharp
// Stop the current animation.
TimeSliderState? state = await timeSlider.GetState();
if (state == TimeSliderState.Playing)
{
    await timeSlider.Stop();
}
```

## Update web document

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#parameter:UpdateWebDocument.Document#1 hash: dbeb1765fe9b8d7b -->

```razor
@* Load a webmap, advance the time extent, and update the original webmap. *@
<MapView @ref="_view">
    <WebMap @ref="_webmap">
        <PortalItem PortalItemId="acea555a4b6f412dae98994bcfdbc002" />
    </WebMap>
    <TimeSliderWidget @ref="_timeSlider" />
</MapView>

@code {
    private MapView? _view;
    private WebMap? _webmap;
    private TimeSliderWidget? _timeSlider;
    
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender && _timeSlider is not null && _webmap is not null)
        {
            await _timeSlider.Next();
            await _timeSlider.UpdateWebDocument(_webmap);
            await _webmap.Save();
        }
    }
}
```

## Actions with trigger handler

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:Actions#1 hash: 87cdacbb431a0a15 -->

```razor
<TimeSliderWidget Mode="TimeSliderMode.Instant"
                  FullTimeExtent="@_fullTimeExtent"
                  OnTriggerActionFunction="@HandleTriggerAction">
    <ActionButton ActionId="quake" Icon="exclamation-mark-triangle" Title="Jump to Earthquake" />
    <ActionButton ActionId="quake-plus-one-month" Icon="organization" Title="One month later" />
</TimeSliderWidget>

@code {
    private TimeSliderWidget? _timeSlider;
    private readonly TimeExtent _fullTimeExtent = new(
        start: new DateTime(2011, 1, 1),
        end: new DateTime(2012, 1, 1)
    );
    
    private async Task HandleTriggerAction(TimeSliderTriggerActionEvent triggerEvent)
    {
        if (_timeSlider is null) return;
        
        var quake = new DateTime(2011, 4, 11, 8, 16, 12, DateTimeKind.Utc);
        var oneMonthLater = quake.AddMonths(1);
        
        switch (triggerEvent.Action?.ActionId)
        {
            case "quake":
                await _timeSlider.SetTimeExtent(new TimeExtent(start: quake, end: quake));
                break;
            case "quake-plus-one-month":
                await _timeSlider.SetTimeExtent(new TimeExtent(start: oneMonthLater, end: oneMonthLater));
                break;
        }
    }
}
```

## Effective stops

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:EffectiveStops#1 hash: 15d7314607a5d176 -->

```csharp
var timeSlider = new TimeSliderWidget(
    fullTimeExtent: new TimeExtent(
        start: new DateTime(2000, 6, 1),
        end: new DateTime(2010, 1, 1)
    ),
    stops: new StopsByInterval(
        interval: new TimeInterval(value: 1, unit: TemporalTime.Years)
    ),
    timeExtent: new TimeExtent(
        start: new DateTime(2001, 1, 1),
        end: new DateTime(2010, 1, 1)
    )
);

IReadOnlyList<DateTime>? effectiveStops = await timeSlider.GetEffectiveStops();
foreach (DateTime stop in effectiveStops ?? [])
{
    Console.WriteLine(stop);
}
```

## Full time extent

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:FullTimeExtent#1 hash: 2ed931a936510e04 -->

```csharp
// ArcGIS: layer.when().then(() => { ... }). GeoBlazor: await layer.Load() or use OnLayerLoaded event.
var timeSlider = new TimeSliderWidget(view: view);

await layer.Load();

// Set up time slider properties based on layer timeInfo
await timeSlider.SetFullTimeExtent(layer.TimeInfo?.FullTimeExtent);
await timeSlider.SetStops(new StopsByInterval(
    interval: layer.TimeInfo?.Interval,
    timeExtent: await timeSlider.GetFullTimeExtent()
));
```

## Loop animation

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:Loop#1 hash: 5eba6b6dee6e0ad8 -->

```csharp
// Start an animation that advances every second and restarts when it reaches the end.
var timeSlider = new TimeSliderWidget(
    loop: true,
    playRate: 1000
);
await timeSlider.Play();
```

## Cumulative mode

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:Mode#1 hash: 4ae93f7bb7973791 -->

```razor
@* A single-thumbed time slider that includes all historic content. *@
<MapView>
    <Map />
    <TimeSliderWidget Mode="TimeSliderMode.CumulativeFromStart"
                      FullTimeExtent="@_fullTimeExtent"
                      TimeExtent="@_timeExtent" />
</MapView>

@code {
    private readonly TimeExtent _fullTimeExtent = new(
        start: new DateTime(2000, 1, 1),
        end: new DateTime(2010, 1, 1)
    );
    
    private readonly TimeExtent _timeExtent = new(
        start: null,
        end: new DateTime(2001, 1, 1)
    );
}
```

## Play rate

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:PlayRate#1 hash: 983b65df27990dd3 -->

```csharp
// Start an animation that advances ten times a second and stops when it reaches the end.
timeSlider.Loop = false;
timeSlider.PlayRate = 100;
await timeSlider.SetLoop(false);
await timeSlider.SetPlayRate(100);
await timeSlider.Play();
```

## State property

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:State#1 hash: 8e9d987fa311851e -->

```csharp
// Display the current state of the time slider.
TimeSliderState? state = await timeSlider.GetState();
switch (state)
{
    case TimeSliderState.Disabled:
        Console.WriteLine("The view is not ready or some properties are not set.");
        break;
    case TimeSliderState.Ready:
        Console.WriteLine("The time slider is ready for use.");
        break;
    case TimeSliderState.Playing:
        Console.WriteLine("The time slider is currently animating.");
        break;
}
```

## Time extent

<!-- key: dymaptic.GeoBlazor.Components.TimeSliderViewModel#property:TimeExtent#1 hash: 08fedad78a17f3cd -->

```razor
@* Use OnPropertyChangeFunction to watch for time extent changes instead of reactiveUtils.watch. *@
<TimeSliderWidget @ref="_timeSlider"
                  Mode="TimeSliderMode.TimeWindow"
                  FullTimeExtent="@_fullTimeExtent"
                  TimeExtent="@_timeExtent"
                  OnPropertyChangeFunction="@HandlePropertyChange" />

@code {
    private TimeSliderWidget? _timeSlider;
    
    private readonly TimeExtent _fullTimeExtent = new(
        start: new DateTime(2019, 3, 3),
        end: new DateTime(2019, 3, 5)
    );
    
    private readonly TimeExtent _timeExtent = new(
        start: new DateTime(2019, 3, 1),
        end: new DateTime(2019, 3, 28)
    );
    
    private async Task HandlePropertyChange(ArcgisTimeSliderCustomElementPropertyChangeEvent changeEvent)
    {
        if (changeEvent.Name == TimeSliderName.TimeExtent && _timeSlider is not null)
        {
            TimeExtent? extent = await _timeSlider.GetTimeExtent();
            if (extent is not null)
            {
                Console.WriteLine($"Time extent now starts at {extent.Start} and finishes at {extent.End}");
            }
        }
    }
}
```
