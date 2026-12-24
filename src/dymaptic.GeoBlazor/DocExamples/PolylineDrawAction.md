## Draw a polyline

<!-- key: dymaptic.GeoBlazor.Components.PolylineDrawAction#class:PolylineDrawAction#1 hash: f633497306fa9342 -->

```razor
@* ArcGIS: draw.create("polyline") with vertex-add, cursor-update and draw-complete listeners.
   GeoBlazor starts the same tool on the sketch widget, which reports the finished graphic
   through OnCreate; the per-vertex feedback has no separate callback. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <GraphicsLayer @ref="_graphicsLayer" />
    </Map>
    <SketchWidget @ref="_sketchWidget" OnCreate="OnCreate" />
</MapView>

@code {
    private GraphicsLayer _graphicsLayer = default!;
    private SketchWidget _sketchWidget = default!;

    private async Task StartDrawingAsync()
    {
        await _sketchWidget.Create(SketchTool.Polyline);
    }

    private async Task OnCreate(CreateEvent createEvent)
    {
        if (createEvent.State != SketchCreateEventState.Complete || createEvent.Graphic is null)
        {
            return;
        }

        await _graphicsLayer.Add(createEvent.Graphic);
    }
}
```

## Live preview while drawing

<!-- key: dymaptic.GeoBlazor.Components.PolylineDrawAction#event:CursorUpdate#1 hash: e183a231a17d7e67 -->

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

<!-- key: dymaptic.GeoBlazor.Components.PolylineDrawAction#event:DrawComplete#1 hash: 8df30d1110bab734 -->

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

<!-- key: dymaptic.GeoBlazor.Components.PolylineDrawAction#event:Redo#1 hash: 33794c069853c6e8 -->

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

<!-- key: dymaptic.GeoBlazor.Components.PolylineDrawAction#event:Undo#1 hash: e6645d8d1be29440 -->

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

<!-- key: dymaptic.GeoBlazor.Components.PolylineDrawAction#event:VertexAdd#1 hash: fb73b63542d74d78 -->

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

<!-- key: dymaptic.GeoBlazor.Components.PolylineDrawAction#event:VertexRemove#1 hash: 01e7b3b900802da6 -->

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
