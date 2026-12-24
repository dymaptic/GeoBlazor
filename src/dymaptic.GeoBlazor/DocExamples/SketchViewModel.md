## Text symbol for point drawing

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#class:SketchViewModel#1 hash: 73ae4628e2e96630 -->

```razor
@* ArcGIS: new SketchViewModel({ view, layer, pointSymbol }). GeoBlazor: a SketchViewModel renders only inside a
   SketchWidget, which gives it the view. Start the draw on the view model so it uses the view model's symbols. *@
<button @onclick="DrawPoint">Draw a point</button>

<MapView Style="height: 500px; width: 100%;">
    <Map>
        <GraphicsLayer @ref="_layer" />
    </Map>
    <SketchWidget>
        <SketchViewModel @ref="_sketchViewModel" Layer="@_layer" PointSymbol="@_textSymbol" />
    </SketchWidget>
</MapView>

@code {
    private GraphicsLayer? _layer;
    private SketchViewModel? _sketchViewModel;

    // Use a text symbol with an icon font for the point symbol.
    private readonly TextSymbol _textSymbol = new TextSymbol(
        text: "",
        color: new MapColor("#7a003c"),
        font: new MapFont(size: 20, family: "CalciteWebCoreIcons")
    );

    private async Task DrawPoint() => await _sketchViewModel!.Create(CreateTool.Point);
}
```

## Polygon symbol

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#class:SketchViewModel#2 hash: be1cd9482ddc9858 -->

```csharp
// Set a custom fill and outline for polygon drawing.
var sketchViewModel = new SketchViewModel(
    polygonSymbol: new SimpleFillSymbol(
        color: new MapColor("#f2bc94"),
        outline: new Outline(color: new MapColor("#722620"), width: new Dimension(3))
    )
);
```

## 3D Z-enabled sketching

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#class:SketchViewModel#3 hash: 63dc79c19459a82d -->

```csharp
// ArcGIS: defaultCreateOptions: { hasZ: true }. GeoBlazor: the same property on CreateOptions.
var sketchVM = new SketchViewModel(
    defaultCreateOptions: new CreateOptions(HasZ: true),
    defaultUpdateOptions: new UpdateOptions(MultipleSelectionEnabled: false, EnableZ: true)
);
```

## Listen to create event

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#class:SketchViewModel#4 hash: f7f729715f16ca33 -->

```csharp
// ArcGIS: sketchVM.on("create", function). GeoBlazor: the OnCreateFunction parameter.
var sketchVM = new SketchViewModel(
    onCreateFunction: async (createEvent) =>
    {
        if (createEvent.State == "complete")
        {
            // Remove the graphic from the layer (Sketch adds it by default).
            await layer.Remove(createEvent.Graphic);
            
            // Use the geometry to query intersecting features.
            await SelectFeatures(createEvent.Graphic.Geometry);
        }
    }
);
```

## Create event

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#event:Create#1 hash: 0fcd1f85c0d4df25 -->

```csharp
// ArcGIS: sketch.on("create", callback). GeoBlazor: OnCreateFunction handles the event.
sketchVM.OnCreateFunction = async (createEvent) =>
{
    if (createEvent.State == "complete")
    {
        await polygonGraphicsLayer.Remove(createEvent.Graphic);
        await SelectFeatures(createEvent.Graphic.Geometry);
    }
};
```

## Delete event

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#event:Delete#1 hash: 5f5b06bf8eb07fe5 -->

```csharp
// Listen to update event to allow deletion.
sketchVM.OnUpdateFunction = async (updateEvent) =>
{
    if (updateEvent.State == "active")
    {
        await sketchVM.Delete();
    }
};

// Listen to delete event for the deleted graphics.
sketchVM.OnDeleteFunction = async (deleteEvent) =>
{
    foreach (var graphic in deleteEvent.Graphics)
    {
        Console.WriteLine($"deleted: {graphic.Id}");
    }
};
```

## Create with options

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#parameter:Create.CreateOptions#1 hash: edffefdff02dd2aa -->

```csharp
// ArcGIS: create("polygon", {mode: "freehand"}). GeoBlazor: Create with CreateOptions.
await sketchVM.Create(CreateTool.FreehandPolygon);

// Create a square (rectangle with preserved aspect ratio).
await sketchVM.Create(CreateTool.Rectangle, new CreateOptions(PreserveAspectRatio: true));

// Create an ellipse (circle without preserved aspect ratio).
await sketchVM.Create(CreateTool.Circle, new CreateOptions(PreserveAspectRatio: false));
```

## Update with transform tool

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#parameter:Update.UpdateOptions#1 hash: 3221c8b70e0bcff9 -->

```csharp
// ArcGIS: update([graphic], options). GeoBlazor: Update method with UpdateOptions.
await sketchVM.Update(selectedGraphic, new UpdateOptions(
    MultipleSelectionEnabled: false,
    Tool: UpdateTool.Transform,
    ToggleToolOnClick: false
));
```

## Default update options

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#property:DefaultUpdateOptions#1 hash: 8656aad6e3ab0ec6 -->

```csharp
// Turn off highlights for update operations.
var svm = new SketchViewModel(
    defaultUpdateOptions: new UpdateOptions(
        MultipleSelectionEnabled: false,
        HighlightOptions: new SketchHighlightOptions(Enabled: false)
    )
);

// Turn off highlights from the update() method.
await svm.Update(graphic, new UpdateOptions(
    MultipleSelectionEnabled: false,
    Tool: UpdateTool.Reshape,
    HighlightOptions: new SketchHighlightOptions(Enabled: false)
));
```

## Point symbol

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#property:PointSymbol#1 hash: cab6f7b074146b15 -->

```csharp
var sketchViewModel = new SketchViewModel(
    pointSymbol: new SimpleMarkerSymbol(
        style: SimpleMarkerSymbolStyle.Circle,
        size: new Dimension(6),
        color: new MapColor(255, 255, 255),
        outline: new Outline(color: new MapColor(50, 50, 50), width: new Dimension(1))
    )
);
```

## Polygon symbol

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#property:PolygonSymbol#1 hash: f0056a6b5fbee6cc -->

```csharp
var sketchViewModel = new SketchViewModel(
    polygonSymbol: new SimpleFillSymbol(
        color: new MapColor(150, 150, 150, 0.2),
        outline: new Outline(color: new MapColor(50, 50, 50), width: new Dimension(2))
    )
);
```

## Polyline symbol

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#property:PolylineSymbol#1 hash: 2e26fdc55beebe46 -->

```csharp
var sketchViewModel = new SketchViewModel(
    polylineSymbol: new SimpleLineSymbol(
        color: new MapColor(130, 130, 130),
        width: new Dimension(2)
    )
);
```

## Active fill symbol

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#property:ActiveFillSymbol#1 hash: 9e6341495cb6a4bf -->

```csharp
var sketchViewModel = new SketchViewModel(
    activeFillSymbol: new SimpleFillSymbol(
        style: SimpleFillSymbolStyle.Solid,
        color: new MapColor(150, 150, 150, 0.2),
        outline: new Outline(color: new MapColor(50, 50, 50), width: new Dimension(0))
    )
);
```

## Place a mesh with the mouse

<!-- key: dymaptic.GeoBlazor.Components.SketchViewModel#parameter:Place.Geometry#1 hash: 4824d6ecb98963a0 -->

```csharp
// ArcGIS builds the box with meshUtils.createBox, which has no GeoBlazor equivalent; GeoBlazor takes a Mesh.
// Place hands the mesh to the user so they position it with the mouse.
var mesh = new Mesh(spatialReference: SpatialReference.Wgs84);

var sketchViewModel = new SketchViewModel();
await sketchViewModel.Place(mesh);

// The finished position arrives on the create event, where event.Graphic.Geometry is the placed mesh.
```
