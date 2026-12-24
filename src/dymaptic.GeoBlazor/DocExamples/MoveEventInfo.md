## Move event info

<!-- key: dymaptic.GeoBlazor.Events.MoveEventInfo#class:MoveEventInfo#1 hash: 54bda7e2cb678015 -->

```razor
<SketchWidget OnUpdate="OnUpdate" />

@code {
    private void OnUpdate(UpdateEvent updateEvent)
    {
        // ArcGIS: event.toolEventInfo.type.includes("move"). GeoBlazor gives the info object a typed shape.
        if (updateEvent.ToolEventInfo is MoveEventInfo move)
        {
            Console.WriteLine($"{move.Type}: {move.Dx}, {move.Dy}");
        }
    }
}
```
