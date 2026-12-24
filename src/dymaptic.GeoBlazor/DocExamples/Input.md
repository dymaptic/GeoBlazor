## Gamepad focus mode

<!-- key: dymaptic.GeoBlazor.Components.Input#class:Input#1 hash: 041661cdf43b9bc1 -->

```csharp
// ArcGIS: view.input.gamepad.enabledFocusMode = "none", so gamepad events fire regardless of focus.
// GeoBlazor reaches the same settings through the view's Input object.
InputGamepadSettings? gamepad = _view.Input?.Gamepad;
await gamepad!.SetEnabledFocusMode(EnabledFocusMode.None);
```
