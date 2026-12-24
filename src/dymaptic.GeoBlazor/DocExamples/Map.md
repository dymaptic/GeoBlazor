## Map with a basemap in a view

<!-- key: dymaptic.GeoBlazor.Components.Map#class:Map#1 hash: 7ec5694753b17d1b -->

```razor
@* ArcGIS creates a Map and hands it to a MapView. In GeoBlazor the Map is a child of the view. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisStreets" />
        </Basemap>
    </Map>
</MapView>
```

## Map load error

<!-- key: dymaptic.GeoBlazor.Components.Map#event:LoadError#1 hash: 48d635bea0d1db40 -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map OnLoadError="OnLoadError">
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private void OnLoadError()
    {
        // The sources that failed to load, when the map reported any.
        foreach (ILoadErrorSource? source in _map.LoadErrorSources ?? [])
        {
            // inspect the source
        }
    }

    private Map _map = default!;
}
```

## React when the view changes

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewChange#1 hash: 063ca1a794f8e94f -->

```csharp
// ArcGIS checks viewElement.ready && viewElement.stationary inside the view-change listener.
// GeoBlazor raises the same event; ask the layer view for its count once the view settles.
async Task OnViewChange()
{
    int? count = await _layerView?.QueryFeatureCount(new Query(Geometry: _view.Extent));
}
```

## Hit test the layer under a click

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewClick#1 hash: da08981ca3dfbbe8 -->

```csharp
// ArcGIS: viewElement.hitTest(event.detail) and then reads result.graphic.geometry.
async Task OnViewClick(ClickEvent clickEvent)
{
    ViewHitTestResult? response = await _view.HitTest(clickEvent);

    Geometry? stateBoundaryPolygon = response?.Results
        .OfType<GraphicHit>()
        .FirstOrDefault(hit => hit.LayerId == _stateBoundaryFeatureLayer.Id)
        ?.Graphic.Geometry;

    if (stateBoundaryPolygon is not null)
    {
        // do something with the polygon
    }
}
```

## Cancel the default double click zoom

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewDoubleClick#1 hash: 1f23075734abac65 -->

```razor
@* ArcGIS cancels the default zoom with event.detail.stopPropagation(). GeoBlazor hands you
   the event but not the DOM event's propagation, so turn the gesture off in the navigation
   settings instead. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13" Navigation="@_navigation">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private readonly Navigation _navigation = new(
        actionMap: new NavigationActionMap());
}
```

## Distance moved in a double tap drag

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewDoubleTapDrag#1 hash: 5430843fd6d4fb15 -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13"
          OnViewDoubleTapDrag="OnDoubleTapDrag">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private void OnDoubleTapDrag(DoubleTapDragEvent dragEvent)
    {
        // The distance moved from the drag origin.
        Console.WriteLine($"x distance: {dragEvent.X}, y distance: {dragEvent.Y}");
    }
}
```

## Cancel the default immediate click behavior

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewImmediateClick#1 hash: d57920702401cb58 -->

```csharp
// ArcGIS cancels the default click behavior with event.detail.stopPropagation().
// GeoBlazor delivers the event to your handler but exposes no propagation control, so use the
// navigation action map to turn the gesture off when you need to.
Navigation navigation = new(actionMap: new NavigationActionMap());
```

## Read the key that was pressed on the view

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewKeyDown#1 hash: 9c3d008a3f713f6f -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13" OnViewKeyDown="OnKeyDown">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private void OnKeyDown(KeyDownEvent keyEvent)
    {
        // ArcGIS stops propagation for "+" and "-" to block keyboard zooming. GeoBlazor gives
        // you the key, so decide what to do with it in your own handler.
        string[] prohibitedKeys = ["+", "-"];

        if (prohibitedKeys.Contains(keyEvent.Key))
        {
            // the reader decides what to do here
        }
    }
}
```

## Cancel the mouse wheel zoom

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewMouseWheel#1 hash: 28259b0caf66d7b7 -->

```csharp
// ArcGIS cancels wheel zooming with event.detail.stopPropagation(). GeoBlazor reports the
// wheel event but not its propagation, so switch the gesture off through the action map.
var navigation = new Navigation(
    actionMap: new NavigationActionMap(mouseWheel: MouseWheelAction.None));
```

## View ready error

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewReadyError#1 hash: 67c296be1238f620 -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13" OnViewReadyError="OnViewReadyError">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private void OnViewReadyError()
    {
        // handle the error
    }
}
```

## Distance moved in a vertical two finger drag

<!-- key: dymaptic.GeoBlazor.Components.Map#event:ViewVerticalTwoFingerDrag#1 hash: fb18f5c9379f943a -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13"
          OnViewVerticalTwoFingerDrag="OnVerticalTwoFingerDrag">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private void OnVerticalTwoFingerDrag(VerticalTwoFingerDragEvent dragEvent)
    {
        // The distance moved vertically from the drag origin.
        Console.WriteLine($"y distance: {dragEvent.Y}");
    }
}
```

## Fetch popup features from a click

<!-- key: dymaptic.GeoBlazor.Components.Map#parameter:FetchPopupFeatures.HitTarget#1 hash: 79e8e34f9ccc49cb -->

```csharp
// ArcGIS walks the async generator viewElement.fetchPopupFeatures(...) yields.
// GeoBlazor awaits the call and returns the features as an array.
async Task OnViewClick(ClickEvent clickEvent)
{
    // GeoBlazor's ClickEvent carries the offset position rather than a screen point object.
    var screenPoint = new ScreenPoint(X: clickEvent.X, Y: clickEvent.Y);
    Graphic[]? features = await _map.FetchPopupFeatures(screenPoint,
        new FetchPopupFeaturesOptions(PointerType: clickEvent.PointerType));

    foreach (Graphic feature in features ?? [])
    {
        // do something with each feature
    }
}
```

## Fetch all popup features for a click

<!-- key: dymaptic.GeoBlazor.Components.Map#parameter:FetchPopupFeatures.HitTarget#2 hash: 5a7a0ea95454763e -->

```csharp
// ArcGIS drains the generator with Array.fromAsync. GeoBlazor's awaited call already
// returns every feature it found.
Graphic[]? features = await _map.FetchPopupFeatures(screenPoint,
    new FetchPopupFeaturesOptions(PointerType: pointerType));
```

## Hit test a click and read the hit graphic

<!-- key: dymaptic.GeoBlazor.Components.Map#parameter:HitTest.HitTarget#1 hash: 4c5e1a2329fa890b -->

```csharp
// ArcGIS takes response.results[0] and checks result.type === "graphic".
async Task OnViewClick(ClickEvent clickEvent)
{
    ViewHitTestResult? response = await _map.HitTest(clickEvent);
    GraphicHit? result = response?.Results.OfType<GraphicHit>().FirstOrDefault();

    if (result is null)
    {
        return;
    }

    Point hitPoint = result.Graphic.Geometry as Point ?? clickEvent.MapPoint;
    Console.WriteLine($"Hit graphic at ({hitPoint.Longitude}, {hitPoint.Latitude})");
}
```

## Hit test only a media layer

<!-- key: dymaptic.GeoBlazor.Components.Map#parameter:HitTest.HitTarget#2 hash: ef7eb529ee453605 -->

```csharp
// ArcGIS: viewElement.hitTest(event.detail, { include: mediaLayer }).
ViewHitTestResult? response = await _map.HitTest(clickEvent,
    new HitTestOptions { IncludeByGeoBlazorId = [_mediaLayer.Id] });

int count = response?.Results.Length ?? 0;
```

## Add a layer once the view is ready

<!-- key: dymaptic.GeoBlazor.Components.Map#parameter:ViewOnReady.Callback#1 hash: c4b6a3d13fa62cd5 -->

```razor
@* ArcGIS awaits viewElement.viewOnReady() and then calls map.add(layer). GeoBlazor renders
   the layer as a child of the map, and a layer added later still joins by being rendered. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        @if (_layer is not null)
        {
            <FeatureLayer Url="@_layer.Url" />
        }
    </Map>
</MapView>

@code {
    private FeatureLayer? _layer;

    protected override void OnInitialized()
    {
        // The layer can be prepared before the child first renders.
        _layer = new FeatureLayer(url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");
    }
}
```

## Find a layer by title

<!-- key: dymaptic.GeoBlazor.Components.Map#property:AllLayers#1 hash: c6b6fefa6ff2b327 -->

```csharp
// ArcGIS: map.allLayers.find((layer) => layer.title === "US Counties").
Layer? foundLayer = _map.AllLayers?.FirstOrDefault(layer => layer.Title == "US Counties");
```

## Find a table by title

<!-- key: dymaptic.GeoBlazor.Components.Map#property:AllTables#1 hash: a571c947529c3358 -->

```csharp
// ArcGIS: map.allTables.find((table) => table.title === "US Counties").
Layer? foundTable = _map.AllTables?.FirstOrDefault(table => table.Title == "US Counties");
```

## Add an analysis to the map

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Analyses#1 hash: 7902d66c18bdf502 -->

```csharp
// ArcGIS: view.analyses.add(elevationProfileAnalysis).
await _map.AddToAnalyses(elevationProfileAnalysis);
```

## Remove an analysis from the map

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Analyses#2 hash: 74a97cfbccb01c3b -->

```csharp
// ArcGIS: view.analyses.remove(elevationProfileAnalysis).
await _map.RemoveFromAnalyses(elevationProfileAnalysis);
```

## Map background color

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Background#1 hash: e4370ceb73e06388 -->

```razor
@* ArcGIS: viewElement.background = new ColorBackground({ color: "magenta" }).
   GeoBlazor nests the background under the map. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <WebmapColorBackground Color="@(new MapColor("magenta"))" />
    </Map>
</MapView>
```

## Basemap from a style name

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Basemap#1 hash: fd1aa6aa431e2bb1 -->

```razor
<MapView Longitude="-98" Latitude="39" Zoom="4">
    <Map>
        @* ArcGIS names the style as "arcgis/navigation"; GeoBlazor spells it as an enum value. *@
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisNavigation" />
        </Basemap>
    </Map>
</MapView>
```

## Basemap from a vector tile layer

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Basemap#2 hash: 88f2ff4c114e1c2f -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap Title="Terrain">
            <VectorTileLayer Url="https://arcgis.com/sharing/rest/content/items/b5676525747f499687f12746441101ef/resources/styles/root.json" />
        </Basemap>
    </Map>
</MapView>
```

## Map center

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Center#1 hash: 1e3e32b53d5dac2b -->

```razor
<MapView Center="@(new Point(-98, 39))" Zoom="4">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>
```

## Set the map center in longitude and latitude

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Center#2 hash: ae0e46d65794d085 -->

```csharp
// ArcGIS: viewElement.center = [-98, 39]. GeoBlazor takes a Point, and the view projects it
// to match its own spatial reference.
await _view.SetCenter(new Point(-98, 39));
```

## Set the map center in map units

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Center#3 hash: 2b20fa9e8662665e -->

```csharp
// The point carries the view's own spatial reference (wkid 2027).
var centerPoint = new Point(
    x: 12804.24,
    y: -1894032.09,
    spatialReference: new SpatialReference(wkid: 2027));

await _view.SetCenter(centerPoint);
```

## Constrain the view to an extent

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Constraints#1 hash: fe3db087f10a883b -->

```csharp
// ArcGIS: viewElement.constraints = new MapViewConstraints({ … }). The same record limits
// lateral movement to Lower Manhattan, the zoom range, and rotation.
await _view.SetConstraints(new MapViewConstraints(
    geometry: new Extent(xmin: -74.020, ymin: 40.700, xmax: -73.971, ymax: 40.73),
    minScale: 500000,
    maxScale: 0,
    rotationEnabled: false));
```

## Constrain the view with explicit LODs

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Constraints#2 hash: ba00e0b9c51324fe -->

```csharp
// ArcGIS builds the LODs with TileInfo.create({ spatialReference, numLODs: 32 }). GeoBlazor
// has no such factory, so take the LODs from the tile info you already have.
var spatialReference = new SpatialReference(wkid: 2154);
IReadOnlyList<LOD>? lods = tileInfo.Lods;

await _view.SetSpatialReference(spatialReference);
await _view.SetCenter(new Point(x: 0, y: 0, spatialReference: spatialReference));
await _view.SetConstraints(new MapViewConstraints(snapToZoom: false, lods: lods));
```

## Recover from a fatal WebGL error

<!-- key: dymaptic.GeoBlazor.Components.Map#property:FatalError#1 hash: 36e1d509444dc2cf -->

```csharp
// ArcGIS watches viewElement.fatalError with reactiveUtils and calls tryFatalErrorRecovery().
// GeoBlazor exposes the error and the recovery call; check the error when you need to react.
Error? fatalError = _map.FatalError;

if (fatalError is not null)
{
    // The view lost its WebGL context; ask it to recover.
    await _map.TryFatalErrorRecovery();
}
```

## Add a graphic to the map

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Graphics#1 hash: e7cdd0849c8dd61b -->

```csharp
// ArcGIS: viewElement.graphics.add(pointGraphic).
await _map.AddToGraphics(pointGraphic);
```

## Remove a graphic from the map

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Graphics#2 hash: 068ad9f6443f83b8 -->

```csharp
// ArcGIS: viewElement.graphics.remove(pointGraphic).
await _map.RemoveFromGraphics(pointGraphic);
```

## Ground with a world and a custom elevation layer

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Ground#1 hash: c3ca11fa572fc9cb -->

```razor
@* ArcGIS: new Map({ ground: new Ground({ layers: [worldElevation, customElevation] }) }).
   GeoBlazor nests both elevation layers under the ground. *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <Ground>
            <ElevationLayer Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
            <ElevationLayer Url="https://my.server.com/arcgis/rest/service/MyElevationService/ImageServer" />
        </Ground>
    </Map>
</SceneView>
```

## Hover highlight with a hit test

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Highlights#1 hash: 46b356c5468cd532 -->

```csharp
ResourceHandle? _hoverHighlight;

// ArcGIS debounces the handler with promiseUtils.debounce; in Blazor your own throttle is
// enough, and the highlight handle removes the previous highlight.
async Task OnPointerMove(PointerMoveEvent pointerEvent)
{
    ViewHitTestResult? response = await _map.HitTest(pointerEvent,
        new HitTestOptions { IncludeByGeoBlazorId = [_featureLayer.Id] });

    GraphicHit? result = response?.Results.OfType<GraphicHit>().FirstOrDefault();

    if (_hoverHighlight is not null)
    {
        await _hoverHighlight.Remove();
    }

    if (result is not null)
    {
        // "temporary" is one of the highlight names the default collection declares.
        _hoverHighlight = await _layerView.Highlight(result.Graphic, "temporary");
    }
}
```

## Override the highlights collection

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Highlights#2 hash: cfd0dca05147b01e -->

```csharp
// ArcGIS: viewElement.highlights = new Collection([ … ]). GeoBlazor assigns the list.
await _map.SetHighlights(
[
    new HighlightOptions(name: "default", color: new MapColor("orange")),
    new HighlightOptions(name: "temporary", color: new MapColor("magenta")),
    new HighlightOptions(name: "table", color: new MapColor("cyan"), fillOpacity: 0.5, haloOpacity: 0)
]);
```

## Add highlight options after initialization

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Highlights#3 hash: a41f6570f2a2cb12 -->

```csharp
// ArcGIS inserts at index 0; GeoBlazor replaces the list, so put the new options first.
HighlightOptions selectionHighlightOptions = new(
    name: "selection",
    color: new MapColor("#ff00ff"),
    haloOpacity: 0.8,
    fillOpacity: 0.2);

await _map.SetHighlights([selectionHighlightOptions, .. _map.Highlights ?? []]);
```

## Turn off navigation gestures

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Navigation#1 hash: c2486492f93dd164 -->

```csharp
// ArcGIS: viewElement.navigation = { gamepad: { enabled: false }, actionMap: { … }, … }.
var navigation = new Navigation(
    actionMap: new NavigationActionMap(
        dragSecondary: NavigationDragAction.None,
        mouseWheel: MouseWheelAction.None),
    browserTouchPanEnabled: false,
    momentumEnabled: false)
{
    Gamepad = new NavigationGamepadSettings(enabled: false)
};

await _view.SetNavigation(navigation);
```

## Turn on the popup component for a web map

<!-- key: dymaptic.GeoBlazor.Components.Map#property:PopupComponentEnabled#1 hash: c8a229c4d3e292ec -->

```razor
@* ArcGIS: <arcgis-map item-id="WEBMAP-ID" popup-component-enabled>. *@
<MapView>
    <Map ItemId="WEBMAP-ID" PopupComponentEnabled="true" />
</MapView>
```

## Dock the popup

<!-- key: dymaptic.GeoBlazor.Components.Map#property:PopupElement#1 hash: 61e1e55e915b2f6c -->

```razor
@* ArcGIS waits for viewOnReady and then sets popupElement.dockEnabled and dockOptions.
   GeoBlazor nests the popup settings under the map. *@
<MapView>
    <Map ItemId="WEBMAP-ID" PopupComponentEnabled="true">
        <PopupWidget DockEnabled="true">
            <PopupDockOptions ButtonEnabled="false"
                              Breakpoint="@(new Breakpoint())"
                              Position="PopupDockPosition.TopRight" />
        </PopupWidget>
    </Map>
</MapView>
```

## Rotate the map

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Rotation#1 hash: ab61b9700bbcfa49 -->

```razor
@* Due north is rotated 90 degrees, pointing to the right side of the view. *@
<MapView Rotation="90">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</MapView>
```

## Rotate the map 180 degrees

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Rotation#2 hash: a14ba50fdc944720 -->

```csharp
// Due north points to the bottom of the view.
await _view.SetRotation(180);
```

## Rotate the map 270 degrees

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Rotation#3 hash: a8bedba3260a5311 -->

```csharp
// Due north points to the left side of the view.
await _view.SetRotation(270);
```

## Reset the map rotation

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Rotation#4 hash: db7500274e841ec9 -->

```csharp
// Zero points due north to the top of the view, which is the default.
await _view.SetRotation(0);
```

## Disable map rotation

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Rotation#5 hash: 0cd400efb88557c1 -->

```csharp
// ArcGIS sets constraints.rotationEnabled = false.
await _view.SetConstraints(new MapViewConstraints(rotationEnabled: false));
```

## Change the map spatial reference

<!-- key: dymaptic.GeoBlazor.Components.Map#property:SpatialReference#1 hash: 995077d68291d326 -->

```csharp
// ArcGIS loads the projectOperator module before changing the spatial reference. GeoBlazor
// takes the spatial reference directly and lets the view project its layers.
await _map.SetSpatialReference(new SpatialReference(wkid: 54035));
```

## Map theme colors

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Theme#1 hash: d06061a8c534ff2a -->

```csharp
// ArcGIS: view.theme = new Theme({ accentColor: "purple", textColor: [125, 255, 13, 0.9] }).
await _map.SetTheme(new Theme(
    accentColor: new MapColor("purple"),
    textColor: new MapColor(125, 255, 13, 0.9)));
```

## Map time extent over a CSV layer

<!-- key: dymaptic.GeoBlazor.Components.Map#property:TimeExtent#1 hash: 80ba2689307e97db -->

```razor
@* The CSV layer declares its own start-time field, and the map narrows the time the view shows. *@
<MapView Longitude="-73.98" Latitude="40.75" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <CSVLayer Url="http://test.com/daily-magazines-sold-in-new-york.csv"
                  TimeInfo="@(new TimeInfo(StartField: "SaleDate"))" />
    </Map>
</MapView>

@code {
    private Map _map = default!;

    private async Task ShowMarchAsync()
    {
        await _map.SetTimeExtent(new TimeExtent(
            start: new DateTime(2019, 3, 24),
            end: new DateTime(2019, 3, 31)));
    }
}
```

## Map time zone

<!-- key: dymaptic.GeoBlazor.Components.Map#property:TimeZone#1 hash: 670a5ed2308ee97d -->

```razor
@* Dates and times display in Pacific/Auckland time. *@
<MapView TimeZone="Pacific/Auckland" Longitude="174.76" Latitude="-36.85" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>
```

## Set the viewpoint to a point and scale

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Viewpoint#1 hash: 8a7f936685a7465f -->

```csharp
// ArcGIS: viewElement.viewpoint = new Viewpoint({ targetGeometry, scale }).
// GeoBlazor takes the same two parts.
await _view.SetViewpoint(new Viewpoint(
    targetGeometry: new Point(longitude: -73.9857, latitude: 40.7484),
    scale: 5000));
```

## Read the current viewpoint

<!-- key: dymaptic.GeoBlazor.Components.Map#property:Viewpoint#2 hash: 3026d93828cc299a -->

```csharp
// ArcGIS: await viewElement.viewOnReady(), then viewElement.viewpoint.clone().
// GeoBlazor has the viewpoint on the view, and an awaited getter that reads it back.
Viewpoint? initialViewpoint = _view.Viewpoint;

Viewpoint? fromJavaScript = await _view.GetViewpoint();
```
