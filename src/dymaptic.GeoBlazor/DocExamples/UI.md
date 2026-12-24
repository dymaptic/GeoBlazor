## Add a widget to a position

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Add.Position#1 hash: e86ac6368b85ffee -->

```csharp
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: await view.Ui.Add() to add a widget to the UI at a specific position.
await view.Ui.Add(toggle, OverlayPosition.TopRight);
```

## Add multiple widgets to a position

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Add.Position#2 hash: 5b13c212937e2518 -->

```csharp
var compass = new CompassWidget();
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: Pass a collection of widgets to Add() to place them at the same position.
await view.Ui.Add(new[] { compass, toggle }, OverlayPosition.TopLeading);
```

## Add widgets of different types

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Add.Position#3 hash: a862e29874f1847c -->

```csharp
var searchWidget = new SearchWidget();

// GeoBlazor: Add both widgets and string IDs (for HTML elements) to the same position.
await view.Ui.Add(new[] { "infoDiv" }, OverlayPosition.BottomLeft);
await view.Ui.Add(searchWidget, OverlayPosition.BottomLeft);
```

## Add components with index control

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Add.Position#4 hash: cd7b6b9a6eeeaed4 -->

```csharp
var compassWidget = new CompassWidget();
var searchWidget = new SearchWidget();
var legendWidget = new LegendWidget();

// GeoBlazor: Use UiOptions to control both position and stacking index.
await view.Ui.Add(compassWidget, new UiOptions { Position = OverlayPosition.TopLeft, Index = 0 });
await view.Ui.Add("infoDiv", new UiOptions { Position = OverlayPosition.BottomTrailing, Index = null });
await view.Ui.Add(searchWidget, new UiOptions { Position = OverlayPosition.TopRight, Index = 0 });
await view.Ui.Add(legendWidget, new UiOptions { Position = OverlayPosition.TopRight, Index = 1 });
```

## Empty a UI position

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Empty.Position#1 hash: 4c5462efc5406a0e -->

```csharp
// Removes all widgets from the top-left corner, including defaults like zoom and compass.
await view.Ui.Empty(OverlayPosition.TopLeft);
```

## Find a widget by ID

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Find.Id#1 hash: c05e99a34d1b216c -->

```csharp
var compassWidget = new CompassWidget { Id = "myCompassWidget" };

await view.Ui.Add(compassWidget, OverlayPosition.TopLeft);

// GeoBlazor: Find returns a UIFind result with the widget reference.
UIFind? result = await view.Ui.Find("myCompassWidget");
```

## Get all components in the view

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:GetComponents.Position#1 hash: b25c0e8d61a60e26 -->

```csharp
// GeoBlazor: GetComponents() without arguments returns all UI components.
UIGetComponent[]? components = await view.Ui.GetComponents();
Console.WriteLine($"There are {components?.Length ?? 0} components added to MapView.");
```

## Get manually placed components

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:GetComponents.Position#2 hash: 04ec42b45e8a977f -->

```csharp
// GeoBlazor: Pass OverlayPosition.Manual to get only manually-positioned components.
UIGetComponent[]? manualComponents = await view.Ui.GetComponents(OverlayPosition.Manual);
Console.WriteLine($"Widget label is: {manualComponents?[0].Label}");
```

## Get components in a specific position

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:GetComponents.Position#3 hash: 5f18cabac4de79d1 -->

```csharp
// GeoBlazor: Pass a position to get components in that corner.
UIGetComponent[]? components = await view.Ui.GetComponents(OverlayPosition.TopLeft);
Console.WriteLine($"There is/are {components?.Length ?? 0} component(s) in MapView's top-left corner.");
```

## Move a widget to a new position

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Move.Position#1 hash: 54c51bd72b784480 -->

```csharp
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: Move() repositions an existing widget.
await view.Ui.Move(toggle, OverlayPosition.BottomLeading);
```

## Move a default widget

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Move.Position#2 hash: 3ff6db0883878269 -->

```csharp
// GeoBlazor: Pass "zoom" to move the default zoom widget.
await view.Ui.Move("zoom", OverlayPosition.BottomLeft);
```

## Move multiple components

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Move.Position#3 hash: 15514f05866cb17d -->

```csharp
var compass = new CompassWidget();
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: Move() does not accept collections directly; call it once per component.
await view.Ui.Move(compass, OverlayPosition.BottomRight);
await view.Ui.Move(toggle, OverlayPosition.BottomRight);
await view.Ui.Move("zoom", OverlayPosition.BottomRight);
```

## Move with index control

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Move.Position#4 hash: d376c547872a2e68 -->

```csharp
var legend = new LegendWidget();

// GeoBlazor: Use UiMoveOptions to control stacking order when moving.
await view.Ui.Move(legend, new UiMoveOptions { Position = OverlayPosition.TopRight, Index = 0 });
```

## Remove a widget

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Remove.Component#1 hash: 5188c07673ea5c3a -->

```csharp
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: Remove() takes the widget reference.
await view.Ui.Remove(toggle);
```

## Remove a default widget

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Remove.Component#2 hash: 55185c0d3e6a9a72 -->

```csharp
// GeoBlazor: Pass "zoom" to remove the default zoom widget.
await view.Ui.Remove("zoom");
```

## Remove multiple components

<!-- key: dymaptic.GeoBlazor.Components.UI#parameter:Remove.Component#3 hash: c2e20d1d9fe897b6 -->

```csharp
var compass = new CompassWidget();
var toggle = new BasemapToggleWidget(nextBasemap: new Basemap("hybrid"));

// GeoBlazor: Remove() does not accept collections directly; call it once per component.
await view.Ui.Remove(compass);
await view.Ui.Remove(toggle);
await view.Ui.Remove("zoom");
```

## Set UI padding

<!-- key: dymaptic.GeoBlazor.Components.UI#property:Padding#1 hash: 0363d79da41fe0a4 -->

```csharp
// GeoBlazor: Set Padding property with a Padding object for all sides, or specific values.
view.Ui.Padding = new Padding { Top = 0, Left = 0, Right = 0, Bottom = 0 };
await view.Ui.SetPadding(new Padding { Top = 0, Left = 0, Right = 0, Bottom = 0 });
```
