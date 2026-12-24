## Create a video view

<!-- key: dymaptic.GeoBlazor.Components.VideoView#class:VideoView#1 hash: ce25e0558a55cda8 -->

```razor
@* GeoBlazor: VideoView is a component that wraps a video layer. *@
<VideoView Layer="@_videoLayer" />

@code {
    private VideoLayer? _videoLayer;
}
```

## Configure navigation settings

<!-- key: dymaptic.GeoBlazor.Components.VideoView#property:Navigation#1 hash: 173573c178154f09 -->

```razor
@* GeoBlazor: Navigation component configures input and camera controls. *@
<VideoView Layer="@_videoLayer">
    <Navigation BrowserTouchPanEnabled="false" MomentumEnabled="false">
        <NavigationGamepadSettings Enabled="false" />
        <NavigationActionMap DragSecondary="DragAction.None" MouseWheel="MouseWheelAction.None" />
    </Navigation>
</VideoView>

@code {
    private VideoLayer? _videoLayer;
}
```

## Add a widget to the UI

<!-- key: dymaptic.GeoBlazor.Components.VideoView#property:Ui#1 hash: fc45839a09befaf6 -->

```csharp
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: view.Ui property provides access to UI management methods.
await view.Ui.Add(toggle, OverlayPosition.TopRight);
```

## Move widgets in the UI

<!-- key: dymaptic.GeoBlazor.Components.VideoView#property:Ui#2 hash: d0d6506484476603 -->

```csharp
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: Move multiple components by calling Move once per component.
await view.Ui.Move("zoom", OverlayPosition.BottomLeft);
await view.Ui.Move(toggle, OverlayPosition.BottomLeft);
```

## Empty a UI position

<!-- key: dymaptic.GeoBlazor.Components.VideoView#property:Ui#3 hash: 53808f56ee0e8e86 -->

```csharp
// GeoBlazor: Empty() removes all widgets from a position.
await view.Ui.Empty(OverlayPosition.BottomLeft);
```

## Remove a widget from the UI

<!-- key: dymaptic.GeoBlazor.Components.VideoView#property:Ui#4 hash: 61a5725ba081ece9 -->

```csharp
// GeoBlazor: Remove() takes the widget reference or string ID.
await view.Ui.Remove("compass");
```
