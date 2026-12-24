## Override the view's highlight options

<!-- key: dymaptic.GeoBlazor.Components.HighlightOptions#class:HighlightOptions#1 hash: b31563095d641d54 -->

```razor
@* ArcGIS: new MapView({ highlights: [ { name: "default", … }, … ] }).
   GeoBlazor takes the same collection as a parameter on the view. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13" Highlights="@_highlights">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
</MapView>

@code {
    private readonly HighlightOptions[] _highlights =
    [
        new(name: "default", color: new MapColor("orange")),
        new(name: "temporary", color: new MapColor("magenta")),
        new(name: "oaks", color: new MapColor("forestgreen"), haloOpacity: 0.8, fillOpacity: 0.3)
    ];
}
```

## Highlight features returned by a query

<!-- key: dymaptic.GeoBlazor.Components.HighlightOptions#class:HighlightOptions#2 hash: 25668cd4b0f2da03 -->

```csharp
ResourceHandle? _highlight;

async Task HighlightOaksAsync()
{
    Query query = await _treesLayer.CreateQuery();
    query.Where = "type = 'Quercus'";
    FeatureSet? result = await _treesLayer.QueryFeatures(query);

    // Remove any previous highlight before applying a new one.
    if (_highlight is not null)
    {
        await _highlight.Remove();
    }

    // ArcGIS names the options on the view's highlights collection; GeoBlazor passes the name.
    _highlight = await _layerView.Highlight(result!.Features!, "oaks");
}
```

## Highlight hit features with the temporary options

<!-- key: dymaptic.GeoBlazor.Components.HighlightOptions#property:Name#1 hash: 7f5f6bf24bd65995 -->

```razor
<MapView @ref="_view" Longitude="-118.805" Latitude="34.027" Zoom="13"
          OnViewPointerMove="OnPointerMove"
          OnViewLayerviewCreate="OnLayerViewCreate">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <FeatureLayer @ref="_featureLayer"
                      Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0" />
    </Map>
</MapView>

@code {
    private MapView _view = default!;
    private FeatureLayer _featureLayer = default!;
    private FeatureLayerView? _layerView;
    private ResourceHandle? _hoverHighlight;

    private void OnLayerViewCreate(LayerViewCreateEvent createEvent)
    {
        if (createEvent.LayerView is FeatureLayerView layerView)
        {
            _layerView = layerView;
        }
    }

    private async Task OnPointerMove(PointerMoveEvent pointerEvent)
    {
        if (_layerView is null)
        {
            return;
        }

        // ArcGIS: view.hitTest(event, { include: featureLayer }).
        ViewHitTestResult? response = await _view.HitTest(pointerEvent,
            new HitTestOptions { IncludeByGeoBlazorId = [_featureLayer.Id] });

        if (response is null)
        {
            return;
        }

        List<Graphic> features = [.. response.Results.OfType<GraphicHit>().Select(hit => hit.Graphic)];

        if (features.Count == 0)
        {
            return;
        }

        if (_hoverHighlight is not null)
        {
            await _hoverHighlight.Remove();
        }

        // "temporary" is one of the two names the default highlights collection declares.
        _hoverHighlight = await _layerView.Highlight(features, "temporary");
    }
}
```

## Highlight with shadow settings in a 3D scene

<!-- key: dymaptic.GeoBlazor.Components.HighlightOptions#property:ShadowDifference#1 hash: 349752e6cea608fc -->

```razor
@* A SceneView highlight can carry shadow color and opacity, which set how far a feature
   stands out from a shadowed background. *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70" Highlights="@_highlights">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
</SceneView>

@code {
    private readonly HighlightOptions[] _highlights =
    [
        new(
            name: "oaks",
            color: new MapColor("forestgreen"),
            haloColor: new MapColor("green"),
            haloOpacity: 0.9,
            fillOpacity: 0.2,
            shadowColor: new MapColor("goldenrod"),
            shadowOpacity: 0.5)
    ];
}
```

## Highlight with a shadow difference

<!-- key: dymaptic.GeoBlazor.Components.HighlightOptions#property:ShadowDifference#2 hash: b75f219ee3900078 -->

```csharp
// ArcGIS highlights features by the name of a view-level options object. The shadow
// difference is one more field on that object in GeoBlazor.
var oaks = new HighlightOptions(
    name: "oaks",
    color: new MapColor("forestgreen"),
    shadowColor: new MapColor("goldenrod"),
    shadowOpacity: 0.5,
    shadowDifference: 0.3);

await oaks.SetShadowDifference(0.3);
```
