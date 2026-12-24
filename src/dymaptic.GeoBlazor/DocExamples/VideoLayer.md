## Video layer properties

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:Title#1 hash: ba02118fd46b142e -->

```razor
@* ArcGIS sets videoLayer.title; the same value is the layer's Title parameter. *@
<VideoLayer Url="url-to-video-service" Title="My Video Layer" />
```

## Description

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:Description#1 hash: 33c595228b329f51 -->

```razor
<VideoLayer Url="url-to-video-service" Description="This is a video layer" />
```

## Copyright

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:Copyright#1 hash: 53ae26d9dcb35dc8 -->

```razor
<VideoLayer Url="url-to-video-service" Copyright="© 2024 Esri" />
```

## Autoplay

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:Autoplay#1 hash: ce2f16e6d53adce6 -->

```razor
@* Playback starts as soon as the layer is ready. *@
<VideoLayer Url="url-to-video-service" Autoplay="true" />
```

## Loop

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:Loop#1 hash: 7df81a81f23940f8 -->

```razor
@* The video restarts from the beginning each time it ends. *@
<VideoLayer Url="url-to-video-service" Loop="true" />
```

## Muted

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:Muted#1 hash: c0a15e9ba91e6be7 -->

```razor
<VideoLayer Url="url-to-video-service" Muted="true" />
```

## Playback rate

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:PlaybackRate#1 hash: 6867a1f84651679d -->

```razor
@* Twice the recorded speed. *@
<VideoLayer Url="url-to-video-service" PlaybackRate="2" />
```

## Spatial reference

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:SpatialReference#1 hash: cbf4cded0e634d2c -->

```razor
@* The spatial reference of the video service's frame geometry. *@
<VideoLayer Url="url-to-video-service">
    <SpatialReference Wkid="4326" />
</VideoLayer>
```

## Telemetry display

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:TelemetryDisplay#1 hash: 958b3519fbaa7f8d -->

```razor
@* Shows only the frame outline; every other telemetry element is turned off. *@
<VideoLayer Url="url-to-video-service">
    <TelemetryDisplay Frame="false"
                      FrameCenter="false"
                      FrameOutline="true"
                      LineOfSight="false"
                      SensorLocation="false"
                      SensorPath="false"
                      SensorTrail="false" />
</VideoLayer>
```

## Sensor symbol

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:SensorSymbol#1 hash: d037b1fa25b7404e -->

```csharp
// A SimpleMarkerSymbol child would fill FrameCenterSymbol instead, so the sensor symbol is set in code.
await videoLayer.SetSensorSymbol(new SimpleMarkerSymbol
{
    Style = SimpleMarkerSymbolStyle.Circle,
    Size = 16,
    Color = new MapColor(255, 127, 0),
    Outline = new Outline(color: new MapColor(255, 255, 255), width: 1.33)
});
```

## Play

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#method:Play#1 hash: 4dc2e06299493da5 -->

```csharp
// ArcGIS: videoLayer.play(). GeoBlazor awaits the same call.
await videoLayer.Play();
```

## Pause

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#method:Pause#1 hash: 80a29c48958287cf -->

```csharp
await videoLayer.Pause();
```

## Reset

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#method:Reset#1 hash: ed83c4e45f20671e -->

```csharp
// Returns playback to the start of the video.
await videoLayer.Reset();
```

## Seek to a time

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#parameter:SetCurrentTime.Timestamp#1 hash: 9e5ecb90ae21beba -->

```csharp
// The timestamp is in seconds from the start of the video.
await videoLayer.SetCurrentTime(30);
```

## Zoom to the initial extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:InitialExtent#1 hash: 3c4f6d851ff17173 -->

```csharp
await layer.Load();

Extent? initialExtent = await layer.GetInitialExtent();

if (initialExtent is not null)
{
    await view.GoTo(initialExtent);
}
```

## Zoom to the full extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#property:FullExtent#1 hash: 5b98cc42107e2132 -->

```csharp
await layer.Load();

Extent? fullExtent = await layer.GetFullExtent();

if (fullExtent is not null)
{
    await view.GoTo(fullExtent);
}
```

## Telemetry color

<!-- key: dymaptic.GeoBlazor.Components.Layers.VideoLayer#parameter:UpdateTelemetryColor.Options#1 hash: 12e51a03cc711b92 -->

```csharp
// Recolors every telemetry element the layer draws.
await videoLayer.UpdateTelemetryColor(new MapColor(255, 127, 0));
```
