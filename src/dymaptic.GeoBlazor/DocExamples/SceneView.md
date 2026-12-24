## Basic scene

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#class:SceneView#1 hash: df3dfe52e72fc13d -->

```razor
@* ArcGIS: new SceneView({ map, container }). GeoBlazor: <SceneView> renders its own container and takes the Map as a child. *@
<SceneView>
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</SceneView>
```

## Scene view ready

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#class:SceneView#2 hash: 5a742faeae63f7d5 -->

```razor
@* ArcGIS waits for view.when() and then calls goTo. GeoBlazor takes the same destination as
   SceneView parameters, so the first render already shows it. *@
<SceneView Longitude="-112" Latitude="38" Zoom="13" Rotation="30" Tilt="60">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</SceneView>
```

## 2D-style center and zoom

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#class:SceneView#3 hash: 54815f053ad441bd -->

```razor
@* SceneView accepts the 2D view properties center and zoom, so moving from MapView to SceneView
   keeps the same markup. *@
<SceneView Longitude="-112" Latitude="38" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</SceneView>
```

## GoTo a location, graphics or extent

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#class:SceneView#4 hash: ae08314ede2da306 -->

```csharp
// ArcGIS: a goTo target object may combine center with heading, or hold graphics or an extent.
// GeoBlazor picks the overload by argument type: Camera for a heading and tilt, a Graphic list or an Extent otherwise.
await view.GoTo(new Camera(position: new Point(longitude: -112, latitude: 38, z: 20000), heading: 45));
await view.GoTo((IReadOnlyList<Graphic>)view.Graphics!, new GoToOptions3D(SpeedFactor: 0.5));
await view.GoTo(new Extent(xmin: 694942, ymin: 5596444, xmax: 1284090, ymax: 6163926,
        spatialReference: SpatialReference.WebMercator),
    new GoToOptions3D(Animate: false));
```

## Satellite scene with terrain

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#class:SceneView#5 hash: 74f3c95fae5b9495 -->

```razor
@* ArcGIS: ground: "world-elevation". GeoBlazor: a Scene with no Ground child already uses the
   world elevation service, so the Basemap is the only setting this sample needs. *@
<SceneView>
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</SceneView>
```

## Initial center

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Center#1 hash: dbe6e2a49c99a1bd -->

```razor
<SceneView Longitude="-112" Latitude="38">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</SceneView>
```

## Center in a projected spatial reference

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Center#2 hash: 03f73df709a75e4f -->

```csharp
// ArcGIS: view.center = new Point(…). GeoBlazor: assign Center, then push it to the scene with SetCenter.
view.Center = new Point(x: 12804.24, y: -1894032.09, z: 12000, spatialReference: new SpatialReference(2027));
await view.SetCenter(view.Center);
```

## Move the center in place

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Center#3 hash: 6264db684b97d766 -->

```csharp
// ArcGIS clones view.center, offsets it and assigns it back. GeoBlazor does the same with Point.Clone.
Point? center = (await view.GetCenter())?.Clone();

if (center is not null)
{
    center.X += 1000; // offset 1 km east
    await view.SetCenter(center);
}
```

## Zoom set by LOD

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Zoom#1 hash: 2fb5b3c19f257ed6 -->

```razor
@* ArcGIS: view.zoom = 3 or 18. GeoBlazor takes Zoom as a parameter for the first render,
   and SetZoom for a change made after the scene is up. *@
<SceneView @ref="view" Longitude="-112" Latitude="38" Zoom="3" />

@code {
    private SceneView? view;

    // Small map scale (LOD 3).
    private Task ZoomOut() => view!.SetZoom(3);

    // Large map scale (LOD 18).
    private Task ZoomIn() => view!.SetZoom(18);
}
```

## Zoom and center in the constructor

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Zoom#2 hash: d012c4bbc38061cd -->

```razor
<SceneView Longitude="-120" Latitude="34" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</SceneView>
```

## Scale

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Scale#1 hash: 33cc2960e85172ea -->

```razor
@* ArcGIS: view.scale = 24000. GeoBlazor: a Scale parameter, or SetScale at runtime. *@
<SceneView @ref="view" Longitude="-112" Latitude="38" />

@code {
    private SceneView? view;

    private Task SetApproximateScale() => view!.SetScale(24000);
}
```

## Camera from a position and heading

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Camera#1 hash: a3bf20893347e5b3 -->

```razor
@* ArcGIS: camera: { position: [lon, lat, elevation], heading }. GeoBlazor: the same values on a
   Camera child, or on the SceneView's Tilt and Rotation parameters. *@
<SceneView Longitude="-112" Latitude="38" ZIndex="50000" Rotation="95">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</SceneView>
```

## Camera with a tilt

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Camera#2 hash: 3b4216a91cd6be67 -->

```razor
@* ArcGIS: camera: { position: { x, y, z }, tilt: 65 }. The same position and tilt as parameters. *@
<SceneView Longitude="-100" Latitude="45" ZIndex="10654" Tilt="65">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</SceneView>
```

## Change the camera heading and tilt

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Camera#3 hash: ab241a3168ef0635 -->

```csharp
// ArcGIS clones view.camera, changes heading and tilt, and assigns it back. GeoBlazor rebuilds a Camera
// from the current position and sets it in one call.
Camera? camera = await view.GetCamera();

if (camera is not null)
{
    await view.SetCamera(new Camera(position: camera.Position, heading: 180, tilt: 45));
}
```

## GoTo a camera position

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Camera#4 hash: ac7c841028518b41 -->

```csharp
await view.GoTo(new Camera(position: new Point(longitude: -122, latitude: 38, z: 50000),
    heading: 180, tilt: 45));
```

## Sun and virtual lighting

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Environment#1 hash: a422425b05657189 -->

```razor
@* ArcGIS assigns view.environment.lighting. GeoBlazor nests the lighting inside the SceneViewEnvironment. *@
<SceneView Longitude="-112" Latitude="38">
    <SceneViewEnvironment>
        <SunLighting Date="@new DateTime(2022, 1, 1, 12, 0, 0, DateTimeKind.Utc)" DirectShadowsEnabled="true" />
    </SceneViewEnvironment>
</SceneView>
```

## Background color without atmosphere

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Environment#2 hash: 6d021e9aa71e3561 -->

```razor
<SceneView Longitude="-112" Latitude="38">
    <SceneViewEnvironment StarsEnabled="false" AtmosphereEnabled="false">
        @* ArcGIS: background: { type: "color", color: [255, 252, 244, 1] }. The scene background is WebsceneColorBackground. *@
        <WebsceneColorBackground Color="@(new MapColor("#fffcf4"))" />
    </SceneViewEnvironment>
</SceneView>
```

## Cloudy weather

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Environment#3 hash: 157837aa19a5c8e9 -->

```razor
@* ArcGIS: weather: { type: "cloudy" }. GeoBlazor names the weather class instead of a type string. *@
<SceneView Longitude="-112" Latitude="38">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
        <Ground>
            <ElevationLayer Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
        </Ground>
    </Map>
    <SceneViewEnvironment>
        <CloudyWeather />
    </SceneViewEnvironment>
</SceneView>
```

## Popup widget

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Popup#1 hash: 3a560cee219299e3 -->

```razor
@* ArcGIS: view.popup = new Popup(). GeoBlazor: the popup is a PopupWidget child of the view. *@
<SceneView Longitude="-112" Latitude="38">
    <PopupWidget />
</SceneView>
```

## Dock the popup

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Popup#2 hash: 0cc8e499c1c1a1b8 -->

```razor
@* ArcGIS: view.popup = { dockEnabled: true, dockOptions: { position: "top-left", breakpoint: false } }. *@
<SceneView Longitude="-112" Latitude="38">
    <PopupWidget DockEnabled="true">
        <PopupDockOptions Position="PopupDockPosition.TopLeft" />
    </PopupWidget>
</SceneView>
```

## Disable the popup

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Popup#3 hash: 1a54f53d6792422a -->

```csharp
// ArcGIS: view.popup = null. GeoBlazor keeps the PopupWidget and turns popup handling off instead.
await view.SetPopupEnabled(false);
```

## Open the popup manually

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:PopupEnabled#1 hash: cfb8bc95d28d6c6c -->

```razor
<SceneView @ref="view" Longitude="-112" Latitude="38" OnViewClick="OnClick">
    <PopupWidget />
</SceneView>

@code {
    private SceneView? view;

    private async Task OnClick(ClickEvent clickEvent)
    {
        // ArcGIS: view.popupEnabled = false, then view.openPopup(…) from a click handler.
        await view!.SetPopupEnabled(false);

        await view.OpenPopup(new ViewPopupOpenOptions
        {
            Location = clickEvent.MapPoint,
            Title = "You clicked here",
            Content = "This is a point of interest"
        });
    }
}
```

## Open the popup with a title and content

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:OpenPopup.Options#1 hash: e825261c746657e7 -->

```razor
<SceneView @ref="view" Longitude="-112" Latitude="38" OnViewClick="OnClick" />

@code {
    private SceneView? view;

    private Task OnClick(ClickEvent clickEvent) =>
        view!.OpenPopup(new ViewPopupOpenOptions
        {
            Location = clickEvent.MapPoint,
            Title = "You clicked here",
            Content = "This is a point of interest"
        });
}
```

## Open the popup and fetch features

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:OpenPopup.Options#2 hash: 65b2d5d8abdabbb2 -->

```razor
@* fetchFeatures: true makes the popup query the layers under the click for features. *@
<SceneView @ref="view" Longitude="-112" Latitude="38" OnViewClick="OnClick" />

@code {
    private SceneView? view;

    private Task OnClick(ClickEvent clickEvent) =>
        view!.OpenPopup(new ViewPopupOpenOptions
        {
            Location = clickEvent.MapPoint,
            FetchFeatures = true
        });
}
```

## Open the popup and follow the page changes

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:OpenPopup.Options#3 hash: 3f4bb0364dafd52a -->

```csharp
// updateLocationEnabled moves the popup to each paginated feature's geometry as the user pages through.
await view.OpenPopup(new ViewPopupOpenOptions
{
    Location = mapPoint,
    Title = "You clicked here",
    Content = "This is a point of interest",
    UpdateLocationEnabled = true
});
```

## Open the popup with a feature menu

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:OpenPopup.Options#4 hash: c6968c685f4dd0fa -->

```razor
@* The feature menu is a PopupWidget setting in GeoBlazor; the open call carries the features and location. *@
<SceneView @ref="view" Longitude="-112" Latitude="38">
    <PopupWidget FeatureMenuOpen="true" />
</SceneView>

@code {
    private SceneView? view;

    private Task OpenWithFeatures(IReadOnlyList<Graphic> graphics) =>
        view!.OpenPopup(new ViewPopupOpenOptions
        {
            Features = graphics,
            Location = graphics[0].Geometry as Point
        });
}
```

## Close the popup

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#method:ClosePopup#1 hash: 413b2414a662b438 -->

```csharp
// ArcGIS checks view.popup.visible before closing. GeoBlazor closes unconditionally; a closed popup stays closed.
if (await view.GetPopupEnabled() == true)
{
    await view.ClosePopup();
}
```

## GoTo and catch a canceled animation

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#method:GoTo#1 hash: fcb3eb6ebf1b7f69 -->

```csharp
// ArcGIS: view.goTo({ center }).catch(…). GeoBlazor awaits the call and catches the same abort.
try
{
    await view.GoTo(new CenterOptions3D(center: new Point(longitude: -126, latitude: 49)));
}
catch (JSException exception) when (exception.Message.Contains("AbortError"))
{
    // A navigation started by the user canceled this one.
}
```

## GoTo with a heading and the current tilt kept

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:GoTo.Options#1 hash: 51a864dd0323e7e4 -->

```csharp
// ArcGIS: view.goTo({ center, heading, tilt: view.camera.tilt }). GeoBlazor carries heading and tilt on a Camera.
Camera? current = await view.GetCamera();

await view.GoTo(new Camera(position: new Point(longitude: -126, latitude: 49, z: current?.Position?.Z),
    heading: 180,
    tilt: current?.Tilt));
```

## GoTo a camera

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:GoTo.Options#2 hash: fe4febd41b0489e7 -->

```csharp
var cam = new Camera(position: new Point(longitude: -100.23, latitude: 65, z: 10000),
    heading: 180, // facing due south
    tilt: 45);   // bird's eye view

await view.GoTo(cam);
```

## GoTo center, zoom, tilt and heading

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:GoTo.Options#3 hash: bdd26afd86b80e12 -->

```csharp
// ArcGIS combines center and zoom with tilt and heading in one goTo target. GeoBlazor splits them:
// center and zoom go on CenterOptions3D, and the camera orientation goes on a Camera.
await view.GoTo(new CenterOptions3D(center: new Point(longitude: -126, latitude: 49), zoom: 13));
await view.GoTo(new Camera(position: new Point(longitude: -126, latitude: 49, z: 20000),
    heading: 105, tilt: 75));
```

## Sequence several GoTo animations

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:GoTo.Options#4 hash: ec64d8c4843ff918 -->

```csharp
// ArcGIS chains the promises returned by goTo. Each awaited GeoBlazor call resolves when its animation ends.
await view.GoTo(graphic1);
await view.GoTo(graphic2);
await view.GoTo(graphic3);
```

## Fetch popup features one at a time

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:FetchPopupFeatures.HitTarget#1 hash: f08206776b99081c -->

```razor
@* ArcGIS returns an async generator and consumes features as they arrive. GeoBlazor waits for the
   whole hit and returns the features as an array; the popup shows them in the same top-to-bottom order. *@
<SceneView @ref="view" Longitude="-112" Latitude="38" OnViewClick="OnClick" />

@code {
    private SceneView? view;

    private async Task OnClick(ClickEvent clickEvent)
    {
        Graphic[]? features = await view!.FetchPopupFeatures(new ScreenPoint(clickEvent.X, clickEvent.Y));

        foreach (Graphic feature in features ?? [])
        {
            Console.WriteLine(feature.Attributes);
        }
    }
}
```

## Count the features available to the popup

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:FetchPopupFeatures.HitTarget#2 hash: ade45e90ecc8ff5c -->

```csharp
Graphic[]? features = await view.FetchPopupFeatures(new ScreenPoint(clickEvent.X, clickEvent.Y),
    new FetchPopupFeaturesOptions { PointerType = clickEvent.PointerType });

Console.WriteLine($"{features?.Length ?? 0} available for popup");
```

## Top-most popup feature

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:FetchPopupFeatures.HitTarget#3 hash: 7a34c3c569487619 -->

```csharp
// ArcGIS takes the first value from an async generator and aborts the rest. GeoBlazor returns
// the complete hit, so the top-most feature is the first element.
Graphic[]? features = await view.FetchPopupFeatures(new ScreenPoint(clickEvent.X, clickEvent.Y),
    new FetchPopupFeaturesOptions { PointerType = clickEvent.PointerType });

Graphic? feature = features?.FirstOrDefault();

Console.WriteLine($"top most feature: {feature?.Attributes}");
```

## HitTest a click

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:HitTest.Options#1 hash: e9ed47a8b5a037ea -->

```razor
<SceneView @ref="view" Longitude="-112" Latitude="38" OnViewClick="OnClick" />

@code {
    private SceneView? view;

    private async Task OnClick(ClickEvent clickEvent)
    {
        // A ClickEvent carries the screen coordinates, so it feeds ScreenPoint directly.
        SceneViewHitTestResult? response = await view!.HitTest(new ScreenPoint(clickEvent.X, clickEvent.Y));
        ISceneViewHit? result = response?.Results.FirstOrDefault();

        if (result is GraphicHit graphicHit)
        {
            Console.WriteLine($"Hit graphic at ({graphicHit.MapPoint.Longitude}, {graphicHit.MapPoint.Latitude})");
        }
        else
        {
            Console.WriteLine("Did not hit any graphic");
        }
    }
}
```

## Screenshot the whole view

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:TakeScreenshot.Options#1 hash: f8374dfeb3cdf588 -->

```razor
@* ArcGIS sets the data url on an img element. In Blazor the screenshot arrives as a data url too,
   so bind it to an img src. *@
<SceneView @ref="view" Longitude="-112" Latitude="38" />
<img src="@_screenshot" alt="Scene screenshot" />

@code {
    private SceneView? view;
    private string? _screenshot;

    private async Task Capture()
    {
        Screenshot? screenshot = await view!.TakeScreenshot();
        _screenshot = screenshot?.DataUrl;
    }
}
```

## Screenshot a small area

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#parameter:TakeScreenshot.Options#4 hash: c0414957212efe7c -->

```csharp
// ArcGIS computes the area from the padding and the view size. GeoBlazor exposes the same numbers
// on the view, so the area can be built the same way.
double innerWidth = (view.Width ?? 0) - (view.Padding?.Left ?? 0) - (view.Padding?.Right ?? 0);
double innerHeight = (view.Height ?? 0) - (view.Padding?.Top ?? 0) - (view.Padding?.Bottom ?? 0);

Screenshot? screenshot = await view.TakeScreenshot(new ScreenshotOptions
{
    Area = new ScreenshotArea
    {
        X = (innerWidth - 200) / 2,
        Y = (innerHeight - 200) / 2,
        Width = 200,
        Height = 200
    }
});

string? dataUrl = screenshot?.DataUrl;
```

## React to a small width breakpoint

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:WidthBreakpoint#1 hash: 3ae787d311f07b0b -->

```razor
@* ArcGIS watches view.widthBreakpoint with reactiveUtils. In Blazor, the breakpoint is a component
   parameter that updates with the view's size, so a property bound to it drives the same decision. *@
<SceneView Longitude="-112" Latitude="38" WidthBreakpoint="WidthBreakpoint" OnViewChange="OnViewChange" />

@code {
    private BreakpointSize? WidthBreakpoint { get; set; }

    private void OnViewChange()
    {
        // ArcGIS: view.ui.components = [] on a mobile-sized view.
        if (WidthBreakpoint == BreakpointSize.Xsmall)
        {
            Console.WriteLine("Mobile width: hide the default UI.");
        }
    }
}
```

## React to a small height breakpoint

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:HeightBreakpoint#1 hash: 4d1e97b5749632cc -->

```razor
<SceneView Longitude="-112" Latitude="38" HeightBreakpoint="HeightBreakpoint" OnViewChange="OnViewChange" />

@code {
    private BreakpointSize? HeightBreakpoint { get; set; }

    private void OnViewChange()
    {
        // ArcGIS: view.ui.components = [] on a mobile-sized view.
        if (HeightBreakpoint == BreakpointSize.Xsmall)
        {
            Console.WriteLine("Mobile height: hide the default UI.");
        }
    }
}
```

## Read the breakpoints

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Breakpoints#1 hash: cbe3787bc27aa9bc -->

```csharp
// ArcGIS sets up reactiveUtils watches on size and breakpoints. GeoBlazor reads the current values
// on demand; call this from OnViewChange to observe the same changes.
Breakpoints? breakpoints = await view.GetBreakpoints();
BreakpointSize? widthBreakpoint = await view.GetWidthBreakpoint();

if (widthBreakpoint == BreakpointSize.Xsmall)
{
    // small layout
}
```

## Watch the animation state

<!-- key: dymaptic.GeoBlazor.Components.Views.SceneView#property:Animation#1 hash: 11c519565499d247 -->

```csharp
// ArcGIS watches view.animation?.state with reactiveUtils. GeoBlazor exposes the animation as an
// object with an awaitable GetState, so the state is read when it is needed.
await view.GoTo(new CenterOptions3D(center: new Point(longitude: -126, latitude: 49)),
    new GoToOptions3D(SpeedFactor: 0.1));

ViewAnimationStateType? state = await view.Animation!.GetState();

switch (state)
{
    case ViewAnimationStateType.Finished:
        Console.WriteLine("Animation finished.");

        break;
    case ViewAnimationStateType.Stopped:
        Console.WriteLine("Animation stopped.");

        break;
}
```
