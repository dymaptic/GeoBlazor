## UTC offset

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:UtcOffset#1 hash: 0e43d33301d4226d -->

```csharp
daylight.UtcOffset = -8;
```

## Local date

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:LocalDate#1 hash: 120222db36856317 -->

```csharp
// ArcGIS: new Date("2005-08-25"). A DateTime carries the same day in Blazor.
daylight.LocalDate = new DateTime(2005, 8, 25);
```

## Time slider position

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:TimeSliderPosition#1 hash: 5888c7c0a28e0fe3 -->

```csharp
// The position is minutes from midnight: 4:00 PM is the 960th minute of the day.
daylight.TimeSliderPosition = 16 * 60;
```

## Set the time through the sun lighting

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:TimeSliderPosition#2 hash: 2cce39e489bc0406 -->

```razor
@* Setting the sun lighting date also moves the widget's time slider, the same way it does in ArcGIS. *@
<SceneView Longitude="-122.418" Latitude="37.775" ZIndex="12000">
    <SceneViewEnvironment>
        <SunLighting Date="@new DateTime(2005, 8, 25, 16, 0, 0)" />
    </SceneViewEnvironment>
    <DaylightWidget />
</SceneView>
```

## Play speed

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:PlaySpeedMultiplier#1 hash: 8983cc3df228f593 -->

```csharp
// Half the default animation speed.
daylight.PlaySpeedMultiplier = 0.5;
```

## Time slider steps

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:TimeSliderSteps#1 hash: 8aef6567cd6435f1 -->

```csharp
// A step of 60 makes the thumb snap at each hour of the day.
daylight.TimeSliderSteps = [60];
```

## Set the date through the sun lighting

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:LocalDate#2 hash: abb0eefe5159f9b0 -->

```razor
@* ArcGIS: lighting = new SunLighting({ date }). In GeoBlazor the lighting is a scene environment child. *@
<SceneView Longitude="-122.418" Latitude="37.775" ZIndex="12000">
    <SceneViewEnvironment>
        <SunLighting Date="@new DateTime(2005, 8, 25, 16, 0, 0)" />
    </SceneViewEnvironment>
</SceneView>
```

## Set the UTC offset through the sun lighting

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DaylightWidget#property:UtcOffset#2 hash: bdff7906ff800752 -->

```razor
@* ArcGIS: lighting = new SunLighting({ displayUTCOffset: -8 }). *@
<SceneView Longitude="-122.418" Latitude="37.775" ZIndex="12000">
    <SceneViewEnvironment>
        <SunLighting DisplayUTCOffset="-8" />
    </SceneViewEnvironment>
</SceneView>
```
