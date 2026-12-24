## Cursor update while creating

<!-- key: dymaptic.GeoBlazor.Events.CursorUpdateEventInfo#class:CursorUpdateEventInfo#1 hash: d0c612ff8147b381 -->

```razor
<SketchWidget OnCreate="OnCreate" />

@code {
    private void OnCreate(CreateEvent createEvent)
    {
        // ArcGIS: event.toolEventInfo.type === "cursor-update".
        if (createEvent.ToolEventInfo is CursorUpdateEventInfo cursorUpdate)
        {
            Console.WriteLine($"{cursorUpdate.Coordinates[0]}, {cursorUpdate.Coordinates[1]}");
        }
    }
}
```
