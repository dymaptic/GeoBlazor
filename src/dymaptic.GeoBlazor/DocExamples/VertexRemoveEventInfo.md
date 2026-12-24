## Vertex remove event info

<!-- key: dymaptic.GeoBlazor.Events.VertexRemoveEventInfo#class:VertexRemoveEventInfo#1 hash: 8a853d12382cd150 -->

```razor
<SketchWidget OnUpdate="OnUpdate" />

@code {
    private void OnUpdate(UpdateEvent updateEvent)
    {
        // ArcGIS: event.toolEventInfo.type === "vertex-remove".
        if (updateEvent.ToolEventInfo is VertexRemoveEventInfo vertexRemove)
        {
            Point? removedPoint = vertexRemove.Removed.First().Geometry as Point;
            Console.WriteLine($"{vertexRemove.Type}: {removedPoint?.X}, {removedPoint?.Y}");
        }
    }
}
```
