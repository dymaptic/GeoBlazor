## Create a video player view model

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#class:VideoPlayerViewModel#1 hash: da7e414dfe86cbb8 -->

```csharp
// Create a video player view model with a video layer.
VideoLayer videoLayer = new VideoLayer(url: "https://example.com/video.mp4");
var videoPlayerViewModel = new VideoPlayerViewModel(layer: videoLayer);
```

## Pause the video layer

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:Pause#1 hash: bbd5af898cbb8ad5 -->

```csharp
await videoPlayerViewModel.Pause();
```

## Play the video layer

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:Play#1 hash: 0b80512ef3029788 -->

```csharp
await videoPlayerViewModel.Play();
```

## Seek backward

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:SeekBackward#1 hash: 46e67ad3836646c2 -->

```csharp
// Seek the video layer backward by 20 seconds.
videoPlayerViewModel.SeekLength = 20;
await videoPlayerViewModel.SeekBackward();
```

## Seek forward

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:SeekForward#1 hash: bd6bf0660cffb9df -->

```csharp
// Seek the video layer forward by 20 seconds.
videoPlayerViewModel.SeekLength = 20;
await videoPlayerViewModel.SeekForward();
```

## Seek to beginning

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:SeekToBeginning#1 hash: 9c9e5a30a912ad33 -->

```csharp
await videoPlayerViewModel.SeekToBeginning();
```

## Seek to ending

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:SeekToEnding#1 hash: 48e1132bd645918e -->

```csharp
await videoPlayerViewModel.SeekToEnding();
```

## Toggle frame center display

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleFrameCenterDisplay#1 hash: ce419776cb16b91b -->

```csharp
await videoPlayerViewModel.ToggleFrameCenterDisplay();
```

## Toggle frame display

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleFrameDisplay#1 hash: 8dad6b09abdc2ea3 -->

```csharp
await videoPlayerViewModel.ToggleFrameDisplay();
```

## Toggle frame outline display

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleFrameOutlineDisplay#1 hash: 6ae198a11df2659c -->

```csharp
await videoPlayerViewModel.ToggleFrameOutlineDisplay();
```

## Toggle loop playback

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleLoopPlayback#1 hash: f7b29bdd38a98fd1 -->

```csharp
await videoPlayerViewModel.ToggleLoopPlayback();
```

## Toggle sensor display

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleSensorDisplay#1 hash: a77425b0caf32cd4 -->

```csharp
await videoPlayerViewModel.ToggleSensorDisplay();
```

## Toggle sensor path display

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleSensorPathDisplay#1 hash: e3873093d8e410e7 -->

```csharp
await videoPlayerViewModel.ToggleSensorPathDisplay();
```

## Toggle sensor sight line display

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleSensorSightLineDisplay#1 hash: 7cedf0d20e1b7c8e -->

```csharp
await videoPlayerViewModel.ToggleSensorSightLineDisplay();
```

## Toggle sensor trail display

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#method:ToggleSensorTrailDisplay#1 hash: 7af5418155a1e373 -->

```csharp
await videoPlayerViewModel.ToggleSensorTrailDisplay();
```

## Change graphics color

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#parameter:ChangeGraphicsColor.Color#1 hash: 1e53d20d8a90ac90 -->

```csharp
// Change the video layer telemetry graphics color to red.
await videoPlayerViewModel.ChangeGraphicsColor(new MapColor("red"));
```

## Change playback speed

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#parameter:ChangePlaybackSpeed.Speed#1 hash: 3643d90e1da42720 -->

```csharp
// Change the video layer playback speed to 2x.
await videoPlayerViewModel.ChangePlaybackSpeed(2);
```

## Seek to specific time

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#parameter:SeekTo.SeekToTime#1 hash: 178c513420cbbb5d -->

```csharp
// Seek the video layer to 30 seconds.
await videoPlayerViewModel.SeekTo(30);
```

## Following mode

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#property:FollowingMode#1 hash: 7babc54b2e5a0756 -->

```csharp
// Follow the sensor location.
videoPlayerViewModel.FollowingMode = FollowingMode.FollowSensor;
```

## Layer property

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#property:Layer#1 hash: ad873b698df8e99c -->

```csharp
// Set the video player view model's layer to a video layer.
videoPlayerViewModel.Layer = videoLayer;
```

## Seek length property

<!-- key: dymaptic.GeoBlazor.Components.VideoPlayerViewModel#property:SeekLength#1 hash: a7ac7df46c51c36b -->

```csharp
// Seek the video layer forward by 5 seconds.
videoPlayerViewModel.SeekLength = 5;
```
