## Draw a multipoint

<!-- key: dymaptic.GeoBlazor.Components.MultipointDrawAction#class:MultipointDrawAction#1 hash: f643d9d5f5cd6b36 -->

```razor
@* ArcGIS: draw.create("multipoint") and then listens for cursor-update, vertex-add,
   vertex-remove and draw-complete. GeoBlazor starts the same tool on the sketch widget, which
   reports each completed graphic through OnCreate instead of the individual vertex events. *@
<MapView @ref="_view" Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <GraphicsLayer @ref="_graphicsLayer" />
    </Map>
    <SketchWidget @ref="_sketchWidget" OnCreate="OnCreate" />
</MapView>

@code {
    private MapView _view = default!;
    private GraphicsLayer _graphicsLayer = default!;
    private SketchWidget _sketchWidget = default!;

    private async Task StartDrawingAsync()
    {
        await _sketchWidget.Create(SketchTool.Multipoint);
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

<!-- key: dymaptic.GeoBlazor.Components.MultipointDrawAction#event:CursorUpdate#1 hash: 8c56f75c18656d32 -->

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

<!-- key: dymaptic.GeoBlazor.Components.MultipointDrawAction#event:DrawComplete#1 hash: 9ef449cc9bf63a9a -->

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

<!-- key: dymaptic.GeoBlazor.Components.MultipointDrawAction#event:Redo#1 hash: 95dac7b0a18fdc68 -->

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

<!-- key: dymaptic.GeoBlazor.Components.MultipointDrawAction#event:Undo#1 hash: 9846721e5835104e -->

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

<!-- key: dymaptic.GeoBlazor.Components.MultipointDrawAction#event:VertexAdd#1 hash: 79364a86a49fcf27 -->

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

<!-- key: dymaptic.GeoBlazor.Components.MultipointDrawAction#event:VertexRemove#1 hash: 6513af3577bf1f5c -->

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
