## Reshape event info

<!-- key: dymaptic.GeoBlazor.Events.ReshapeEventInfo#class:ReshapeEventInfo#1 hash: 9e532bc62e1010cb -->

```razor
<SketchWidget OnUpdate="OnUpdate" />

@code {
    private void OnUpdate(UpdateEvent updateEvent)
    {
        // ArcGIS: event.toolEventInfo.type.includes("reshape").
        if (updateEvent.ToolEventInfo is ReshapeEventInfo reshape)
        {
            Console.WriteLine($"{reshape.Type}: {updateEvent.Graphics[0].Geometry}");
        }
    }
}
```
