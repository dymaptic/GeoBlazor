## Connected gamepad devices

<!-- key: dymaptic.GeoBlazor.Components.InputGamepadSettings#property:Devices#1 hash: 68e938ccba626450 -->

```csharp
// ArcGIS listens for "change" on view.input.gamepad.devices and walks the list.
// GeoBlazor exposes the same list; read it after the view is ready.
IReadOnlyList<GamepadInputDevice>? devices = _view.Input?.Gamepad?.Devices;

foreach (GamepadInputDevice device in devices ?? [])
{
    // Native is the browser's Gamepad object for the device.
    Gamepad? native = device.Native;
}
```
