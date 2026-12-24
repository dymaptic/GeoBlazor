## Draw a polyline in click mode

<!-- key: dymaptic.GeoBlazor.Model.Draw#class:Draw#1 hash: 32c992662cc9bbdb -->

```csharp
// ArcGIS: new Draw({ view }) then draw.create("polyline", { mode: "click" }).
// GeoBlazor: Draw takes no view at construction, and Create returns the typed PolylineDrawAction.
// The Value2 overload is the polyline one; ToolType.Polyline returns the base DrawAction instead.
var draw = new Draw();
PolylineDrawAction? action = await draw.Create(Value2.Polyline, new DrawOptions { Mode = Mode.Click });

if (action is null)
{
    return;
}

// ArcGIS: action.on("vertex-add" | "cursor-update" | "draw-complete"). GeoBlazor: the event callbacks.
action.OnVertexAddFunction = e =>
{
    MeasureLine(e.Vertices);
    return Task.CompletedTask;
};

action.OnCursorUpdateFunction = e =>
{
    MeasureLine(e.Vertices);
    return Task.CompletedTask;
};

action.OnDrawCompleteFunction = e =>
{
    MeasureLine(e.Vertices);
    return Task.CompletedTask;
};
```
