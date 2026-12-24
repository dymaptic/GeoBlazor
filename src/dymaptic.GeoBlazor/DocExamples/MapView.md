## Basic map view

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#class:MapView#1 hash: 29a621a70f7f78b0 -->

```razor
@* ArcGIS: new MapView({ map, container, center }). GeoBlazor: <MapView> renders its own container,
   and longitude/latitude replace the center array. *@
<MapView Longitude="-100" Latitude="35">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>
```

## Scale

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#class:MapView#2 hash: 7d1865513a0b3226 -->

```razor
@* ArcGIS: view.scale = 24000. GeoBlazor: a Scale parameter, or SetScale on a live view. *@
<MapView @ref="view" Longitude="-100" Latitude="35" Scale="24000">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private MapView? view;

    private Task SetApproximateScale() => view!.SetScale(24000);
}
```

## GoTo once the view is ready

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#class:MapView#3 hash: 35a1ff8c52563393 -->

```razor
@* ArcGIS waits for view.when() and then calls goTo. GeoBlazor raises OnViewReadyChange for the same moment. *@
<MapView @ref="view" Longitude="-100" Latitude="35" Zoom="4" OnViewReadyChange="GoToLocation">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    [Inject] private IJSRuntime JsRuntime { get; set; } = default!;

    private MapView? view;

    private async Task GoToLocation()
    {
        try
        {
            await view!.GoTo(new CenterOptions3D(center: new Point(longitude: -112, latitude: 38),
                zoom: 12));
        }
        catch (JSException exception)
        {
            // A rejected view cannot display, usually because WebGL is unavailable.
            Console.Error.WriteLine($"MapView rejected: {exception.Message}");
        }
    }
}
```

## Extent overrides zoom

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#class:MapView#4 hash: 11cdfb5eedfdbd0a -->

```razor
@* When both are set, ArcGIS keeps the center but takes the scale from the extent. GeoBlazor passes
   both through the same way, so the extent wins here too. *@
<MapView Longitude="0" Latitude="0" Zoom="10"
         Extent="@(new Extent(xmin: -1000000, ymin: -1000000, xmax: 1000000, ymax: 1000000,
             spatialReference: SpatialReference.WebMercator))">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>
```

## Basemap from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#class:MapView#5 hash: 48f1ecef66960b0a -->

```razor
@* ArcGIS: new Basemap({ portalItem: { id } }). GeoBlazor: a PortalItem child of the Basemap. *@
<MapView Longitude="-100" Latitude="35" Zoom="3">
    <Map>
        <Basemap>
            <PortalItem PortalItemId="6553466517dd4d5e8b0c518b8d6b64cb" />
        </Basemap>
    </Map>
</MapView>
```

## Set center, zoom and then an extent

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#class:MapView#6 hash: 39416971a6f25472 -->

```csharp
// ArcGIS projects the extent with projectOperator before assigning it. GeoBlazor projects a view
// destination into the view's spatial reference for you.
await view.SetCenter(new Point(longitude: -112, latitude: 38));
await view.SetZoom(13);
await view.SetExtent(new Extent(xmin: -9177882, ymin: 4246761, xmax: -9176720, ymax: 4247967,
    spatialReference: SpatialReference.WebMercator));
```

## LODs on the view constraints

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#class:MapView#7 hash: 8590e82d26723ea9 -->

```csharp
// ArcGIS builds the LODs with TileInfo.create({ spatialReference }).lods. GeoBlazor has no TileInfo.Create
// wrapper, so the same LODs are declared directly on the constraints.
view.Constraints = new MapViewConstraints
{
    Lods =
    [
        new LOD(level: 0, resolution: 156543.03392800014, scale: 591657527.591555),
        new LOD(level: 1, resolution: 78271.51696399994, scale: 295828763.795777),
        new LOD(level: 2, resolution: 39135.75848200009, scale: 147914381.897889),
        new LOD(level: 3, resolution: 19567.87924099992, scale: 73957190.948944)
    ]
};
```

## Screenshot once the view settles

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#parameter:TakeScreenshot.Options#1 hash: 3a58550771eb661a -->

```razor
@* ArcGIS waits for reactiveUtils.whenOnce(() => !view.updating). GeoBlazor exposes the same flag as
   the Updating property, so the check is a plain condition. *@
<MapView @ref="view" Longitude="-100" Latitude="35" Zoom="4" />
<img src="@_screenshot" alt="Map screenshot" />

@code {
    private MapView? view;
    private string? _screenshot;

    private async Task CaptureWhenSettled()
    {
        if (view?.Updating == true)
        {
            return;
        }

        Screenshot? screenshot = await view!.TakeScreenshot();
        _screenshot = screenshot?.DataUrl;
    }
}
```

## Square thumbnail

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#parameter:TakeScreenshot.Options#2 hash: b09d96fdbe572a36 -->

```csharp
// `view` is the MapView captured with @ref. ArcGIS sets the data url on an img element;
// in Blazor the same data url binds to an img src.
Screenshot? screenshot = await view.TakeScreenshot(new ScreenshotOptions { Width = 200, Height = 200 });

string? thumbnailDataUrl = screenshot?.DataUrl;
```

## High resolution square screenshot

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#parameter:TakeScreenshot.Options#3 hash: 340c88d4407fc3d0 -->

```csharp
// `view` is the MapView captured with @ref. A larger size asks the map to render more pixels,
// so the result stays sharp on a high resolution display.
Screenshot? screenshot = await view.TakeScreenshot(new ScreenshotOptions { Width = 2048, Height = 2048 });

string? dataUrl = screenshot?.DataUrl;
```

## Screenshot for a HiDPI screen at 2x

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#parameter:TakeScreenshot.Options#4 hash: 84b129e635cb97a1 -->

```csharp
// `view` is the MapView captured with @ref. ArcGIS multiplies the view size by a pixel ratio;
// the view reports its size in pixels, so the same multiplication works in C#.
const int pixelRatio = 2;

Screenshot? screenshot = await view.TakeScreenshot(new ScreenshotOptions
{
    Width = (int)((view.Width ?? 0) * pixelRatio),
    Height = (int)((view.Height ?? 0) * pixelRatio)
});
```

## Screenshot at the device pixel ratio

<!-- key: dymaptic.GeoBlazor.Components.Views.MapView#parameter:TakeScreenshot.Options#5 hash: 39e5ebd02e0e230d -->

```csharp
// `view` is the MapView captured with @ref. ArcGIS reads window.devicePixelRatio; Blazor has no direct
// equivalent, so pass the ratio in from JavaScript interop, or use a fixed factor when the target display is known.
double pixelRatio = await JsRuntime.InvokeAsync<double>("eval", "window.devicePixelRatio");

Screenshot? screenshot = await view.TakeScreenshot(new ScreenshotOptions
{
    Width = (int)((view.Width ?? 0) * pixelRatio),
    Height = (int)((view.Height ?? 0) * pixelRatio)
});
```
