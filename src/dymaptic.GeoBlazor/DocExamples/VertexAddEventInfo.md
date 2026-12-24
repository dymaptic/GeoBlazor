## Vertex add event info

<!-- key: dymaptic.GeoBlazor.Events.VertexAddEventInfo#class:VertexAddEventInfo#1 hash: 156182d6e533e947 -->

```razor
<SketchWidget OnCreate="OnCreate" />

@code {
    private void OnCreate(CreateEvent createEvent)
    {
        // ArcGIS: event.toolEventInfo.type === "vertex-add".
        if (createEvent.ToolEventInfo is VertexAddEventInfo vertexAdd)
        {
            Point? addedPoint = vertexAdd.Added.First().Geometry as Point;
            Console.WriteLine($"{vertexAdd.Type}: {addedPoint?.X}, {addedPoint?.Y}");
        }
    }
}
```
