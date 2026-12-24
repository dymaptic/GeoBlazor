## Rotate event info

<!-- key: dymaptic.GeoBlazor.Events.RotateEventInfo#class:RotateEventInfo#1 hash: c1aef480a6d7d155 -->

```razor
<SketchWidget OnUpdate="OnUpdate" />

@code {
    private void OnUpdate(UpdateEvent updateEvent)
    {
        // ArcGIS: event.tool === "transform", then read event.toolEventInfo. GeoBlazor names both types.
        if (updateEvent.Tool == UpdateTool.Transform && updateEvent.ToolEventInfo is RotateEventInfo rotate)
        {
            Console.WriteLine(rotate.Type);
        }
    }
}
```
