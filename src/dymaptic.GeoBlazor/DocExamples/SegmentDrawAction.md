## Cursor update event

<!-- key: dymaptic.GeoBlazor.Components.SegmentDrawAction#event:CursorUpdate#1 hash: a6e787a51505eb79 -->

```csharp
// Listen to cursor updates during drawing to give visual feedback
// evt.Vertices is a flat list of x/y coordinates: [x1, y1, x2, y2, ...]
var action = new SegmentDrawAction(onCursorUpdateFunction: OnCursorUpdate);

async Task OnCursorUpdate(CursorUpdateEvent evt)
{
    // The Vertices collection contains the current polygon vertices as a flat array
    // Convert to rings format: [[x1, y1], [x2, y2], ...] for Polygon constructor
    var coordinates = evt.Vertices;
    Console.WriteLine($"Cursor moved. Vertices count: {coordinates.Count / 2}");
    
    // Create and display a temporary polygon from the current vertices
    // Graphics would be rendered as view children in Razor or added via view APIs
}
```

## Draw complete event

<!-- key: dymaptic.GeoBlazor.Components.SegmentDrawAction#event:DrawComplete#1 hash: edead178ed824afb -->

```csharp
// Listen to draw-complete to process the finished polygon
// evt.Vertices is a flat list of x/y coordinates
var action = new SegmentDrawAction(onDrawCompleteFunction: OnDrawComplete);

async Task OnDrawComplete(DrawCompleteEvent evt)
{
    // The completed polygon vertices are in evt.Vertices as a flat array
    var coordinates = evt.Vertices;
    Console.WriteLine($"Drawing complete. Total vertices: {coordinates.Count / 2}");
    
    // Create the final polygon geometry from the vertices
    // Use the coordinates to construct a Polygon and add to the map
}
```

## Vertex add event

<!-- key: dymaptic.GeoBlazor.Components.SegmentDrawAction#event:VertexAdd#1 hash: 6f151c58a7b757d2 -->

```csharp
// Listen to vertex-add events to update the display as vertices are added
// evt.Vertices is a flat list of x/y coordinates, evt.VertexIndex is the index of the new vertex
var action = new SegmentDrawAction(onVertexAddFunction: OnVertexAdd);

async Task OnVertexAdd(VertexAddEvent evt)
{
    // A new vertex was added at the specified index
    var vertexIndex = evt.VertexIndex;
    var coordinates = evt.Vertices;
    Console.WriteLine($"Vertex added at index {vertexIndex}. Total vertices: {coordinates.Count / 2}");
    
    // Update the displayed polygon with the new vertex
}
```
