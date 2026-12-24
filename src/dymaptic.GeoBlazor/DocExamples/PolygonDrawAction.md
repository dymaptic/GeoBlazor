## Draw a polygon

<!-- key: dymaptic.GeoBlazor.Components.PolygonDrawAction#class:PolygonDrawAction#1 hash: 5f6081966a75732c -->

```razor
@* ArcGIS: draw.create("polygon") with vertex-add, vertex-remove, cursor-update and
   draw-complete listeners. GeoBlazor starts the same tool on the sketch widget, which reports
   the finished graphic through OnCreate; the per-vertex feedback has no separate callback. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <GraphicsLayer @ref="_graphicsLayer" />
    </Map>
    <SketchWidget OnCreate="OnCreate" />
</MapView>

@code {
    private GraphicsLayer _graphicsLayer = default!;

    private async Task StartDrawingAsync()
    {
        await _sketchWidget.Create(SketchTool.Polygon);
    }

    private async Task OnCreate(CreateEvent createEvent)
    {
        if (createEvent.State != SketchCreateEventState.Complete || createEvent.Graphic is null)
        {
            return;
        }

        await _graphicsLayer.Add(createEvent.Graphic);
    }

    private SketchWidget _sketchWidget = default!;
}
```

## Live preview while drawing

<!-- key: dymaptic.GeoBlazor.Components.PolygonDrawAction#event:CursorUpdate#1 hash: 42754949d4756ee4 -->

```csharp
// ArcGIS fires the "cursor-update" event while the multipoint is being drawn, so the graphic can follow
// the pointer. GeoBlazor's sketch widget reports the in-progress graphic in the create event's
// Active state instead.
void OnCreate(CreateEvent createEvent)
{
    if (createEvent.State == SketchCreateEventState.Active)
    {
        Graphic? preview = createEvent.Graphic;
    }
}
```

## Drawing completed

<!-- key: dymaptic.GeoBlazor.Components.PolygonDrawAction#event:DrawComplete#1 hash: ca55db219b88674c -->

```csharp
// ArcGIS fires "draw-complete" when the drawing finishes. GeoBlazor reports the same moment as the
// create event's Complete state.
async Task OnCreate(CreateEvent createEvent)
{
    if (createEvent.State == SketchCreateEventState.Complete && createEvent.Graphic is not null)
    {
        await _graphicsLayer.Add(createEvent.Graphic);
    }
}
```

## Last vertex redone

<!-- key: dymaptic.GeoBlazor.Components.PolygonDrawAction#event:Redo#1 hash: add5e0993d4fa024 -->

```csharp
// ArcGIS fires "redo" when the last vertex is undone or redone mid-draw. GeoBlazor's sketch
// widget reports only the create event's states, so rebuild the graphic from the completed one.
async Task OnCreate(CreateEvent createEvent)
{
    if (createEvent.State == SketchCreateEventState.Complete && createEvent.Graphic is not null)
    {
        await _graphicsLayer.Add(createEvent.Graphic);
    }
}
```

## Last vertex undone

<!-- key: dymaptic.GeoBlazor.Components.PolygonDrawAction#event:Undo#1 hash: dac215faa81e8602 -->

```csharp
// ArcGIS fires "undo" when the last vertex is undone or redone mid-draw. GeoBlazor's sketch
// widget reports only the create event's states, so rebuild the graphic from the completed one.
async Task OnCreate(CreateEvent createEvent)
{
    if (createEvent.State == SketchCreateEventState.Complete && createEvent.Graphic is not null)
    {
        await _graphicsLayer.Add(createEvent.Graphic);
    }
}
```

## A vertex was added

<!-- key: dymaptic.GeoBlazor.Components.PolygonDrawAction#event:VertexAdd#1 hash: 8f11f303a9afc752 -->

```csharp
// ArcGIS fires the "vertex-add" event while the multipoint is being drawn, so the graphic can follow
// the pointer. GeoBlazor's sketch widget reports the in-progress graphic in the create event's
// Active state instead.
void OnCreate(CreateEvent createEvent)
{
    if (createEvent.State == SketchCreateEventState.Active)
    {
        Graphic? preview = createEvent.Graphic;
    }
}
```

## A vertex was removed

<!-- key: dymaptic.GeoBlazor.Components.PolygonDrawAction#event:VertexRemove#1 hash: 491f08322cefd8b0 -->

```csharp
// ArcGIS fires the "vertex-remove" event while the multipoint is being drawn, so the graphic can follow
// the pointer. GeoBlazor's sketch widget reports the in-progress graphic in the create event's
// Active state instead.
void OnCreate(CreateEvent createEvent)
{
    if (createEvent.State == SketchCreateEventState.Active)
    {
        Graphic? preview = createEvent.Graphic;
    }
}
```
