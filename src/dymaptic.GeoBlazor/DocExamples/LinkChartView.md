## Link chart view from a portal item

<!-- key: dymaptic.GeoBlazor.Components.LinkChartView#class:LinkChartView#1 hash: 870ef9f361aa61f1 -->

```razor
@* ArcGIS: new LinkChartView({ container: "viewDiv", map: new WebLinkChart({ portalItem }) }).
   GeoBlazor nests the web link chart under the view, and the portal item under the chart. *@
<LinkChartView>
    <WebLinkChart>
        <PortalItem PortalItemId="e62b3b3c9e37400d91648fb0a8801e8a" />
    </WebLinkChart>
</LinkChartView>
```

## Hit test on specific layers

<!-- key: dymaptic.GeoBlazor.Components.LinkChartView#parameter:HitTest.Options#1 hash: 8776e846ee89d191 -->

```csharp
// ArcGIS: view.on("click", …) then view.hitTest(event, { include: [csvLayer, featureLayer] }).
// A link chart view raises no click event in GeoBlazor, so call the hit test from your own
// handler with a screen point, and name the layers by their GeoBlazor ids.
async Task HitTestAtAsync(ScreenPoint screenPoint)
{
    ViewHitTestResult? response = await _view.HitTest(screenPoint,
        new HitTestOptions { IncludeByGeoBlazorId = [_csvLayer.Id, _featureLayer.Id] });

    foreach (GraphicHit hit in response?.Results.OfType<GraphicHit>() ?? [])
    {
        // Origin carries the GeoBlazor layer id and the ArcGIS layer id, but not the layer
        // itself, so look the layer up from the id when you need its properties.
        Guid? layerId = hit.Graphic.Origin?.LayerId;
    }
}
```

## Hit test excluding the view's own graphics

<!-- key: dymaptic.GeoBlazor.Components.LinkChartView#parameter:HitTest.Options#2 hash: d113af89981f267e -->

```csharp
// ArcGIS: view.hitTest(event, { exclude: view.graphics }).
// GeoBlazor excludes the graphics layer that holds them.
async Task HitTestWithoutGraphicsAsync(ScreenPoint screenPoint)
{
    ViewHitTestResult? response = await _view.HitTest(screenPoint,
        new HitTestOptions { ExcludeByGeoBlazorId = [_graphicsLayer.Id] });

    List<GraphicHit> graphicHits = [.. response?.Results.OfType<GraphicHit>() ?? []];
}
```

## Hit test on a media layer

<!-- key: dymaptic.GeoBlazor.Components.LinkChartView#parameter:HitTest.Options#3 hash: 8a8772706e66d3f7 -->

```csharp
// ArcGIS: view.hitTest(event, { include: mediaLayer }).
async Task HitTestMediaLayerAsync(ScreenPoint screenPoint)
{
    ViewHitTestResult? response = await _view.HitTest(screenPoint,
        new HitTestOptions { IncludeByGeoBlazorId = [_mediaLayer.Id] });

    int count = response?.Results.Length ?? 0;
}
```

## Link chart view background color

<!-- key: dymaptic.GeoBlazor.Components.LinkChartView#property:Background#1 hash: 7b792801182d8076 -->

```razor
@* ArcGIS autocasts { color: "magenta" } to a ColorBackground; GeoBlazor nests a WebmapColorBackground
   under the view. *@
<LinkChartView>
    <WebLinkChart>
        <PortalItem PortalItemId="e62b3b3c9e37400d91648fb0a8801e8a" />
    </WebLinkChart>
    <WebmapColorBackground Color="@(new MapColor("magenta"))" />
</LinkChartView>
```

## Map view background color

<!-- key: dymaptic.GeoBlazor.Components.LinkChartView#property:Background#2 hash: 7e7c2d70206008ad -->

```razor
@* ArcGIS autocasts { color: "magenta" } to a ColorBackground; GeoBlazor nests a WebmapColorBackground
   under the view. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <WebmapColorBackground Color="@(new MapColor("magenta"))" />
</MapView>
```
