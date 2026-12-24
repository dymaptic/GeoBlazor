## Draw a point

<!-- key: dymaptic.GeoBlazor.Components.PointDrawAction#class:PointDrawAction#1 hash: 9d76207672e83fef -->

```razor
@* ArcGIS: draw.create("point") with cursor-update and draw-complete listeners.
   GeoBlazor starts the same tool on the sketch widget, which reports the finished
   graphic through OnCreate. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <SketchWidget OnCreate="OnCreate" />
</MapView>

@code {
    private async Task OnCreate(CreateEvent createEvent)
    {
        if (createEvent.State != SketchCreateEventState.Complete || createEvent.Graphic is null)
        {
            return;
        }

        Point? point = createEvent.Graphic.Geometry as Point;
    }
}
```

## Live preview while drawing

<!-- key: dymaptic.GeoBlazor.Components.PointDrawAction#event:CursorUpdate#1 hash: 239fb962555d94f1 -->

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

<!-- key: dymaptic.GeoBlazor.Components.PointDrawAction#event:DrawComplete#1 hash: e11805a64e55f3f5 -->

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
