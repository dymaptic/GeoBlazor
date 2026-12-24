## Move the view once by an angle

<!-- key: dymaptic.GeoBlazor.Components.DirectionalPadViewModel#parameter:MoveOnce.Angle#1 hash: 15abff5182b9b792 -->

```csharp
// ArcGIS calls moveOnce(90) from a keydown handler; GeoBlazor awaits the same method with the same angle.
await viewModel.MoveOnce(90);
```

## Rotate around the widget center

<!-- key: dymaptic.GeoBlazor.Components.DirectionalPadViewModel#parameter:BeginFollowingPointer.WidgetCenter#1 hash: 1c9f651d81be0a5e -->

```csharp
// ArcGIS measures the button container with getBoundingClientRect() and passes its center as the
// widget center. GeoBlazor takes both points as Vector values, so the caller measures the element.
await viewModel.BeginFollowingPointer(
    pointerLocation: new Vector { X = pointerX, Y = pointerY },
    widgetCenter: new Vector { X = centerX, Y = centerY });
```

## Read the current rotation

<!-- key: dymaptic.GeoBlazor.Components.DirectionalPadViewModel#property:Rotation#1 hash: ea89f396e4f85f41 -->

```csharp
// ArcGIS watches directionalPadViewModel.rotation with reactiveUtils. GeoBlazor has no watcher,
// so read the current angle from the view model.
double? rotation = viewModel.Rotation;
```
