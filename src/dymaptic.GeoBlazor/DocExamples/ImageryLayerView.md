## Highlight imagery features with a named option

<!-- key: dymaptic.GeoBlazor.Components.ImageryLayerView#parameter:Highlight.Options#1 hash: 12336cbbe01dbfaa -->

```csharp
ResourceHandle? _highlight;

async Task HighlightForestedAsync()
{
    // ArcGIS pushes a named entry into view.highlights; GeoBlazor assigns the collection.
    _view.Highlights =
    [
        new HighlightOptions(
            name: "forest",
            color: new MapColor("forestgreen"),
            haloOpacity: 0.8,
            fillOpacity: 0.3)
    ];

    Query query = await _imageryLayer.CreateQuery();
    query.Where = "Category = 'Forested'";
    FeatureSet? result = await _imageryLayer.QueryFeatures(query);

    if (_highlight is not null)
    {
        await _highlight.Remove();
    }

    _highlight = await _imageryLayerView.Highlight(result!.Features!, "forest");
}
```

## Highlight a pixel range in one band

<!-- key: dymaptic.GeoBlazor.Components.ImageryLayerView#parameter:Highlight.Options#2 hash: 046fb2c3dd2d183d -->

```csharp
// ArcGIS: layerView.highlight({ pixelRanges: [[-50,-40],[40,50]], bandId: 0 }).
// GeoBlazor passes the same ranges as JSON range strings alongside the band id.
var target = new SingleBandPixelHighlightTarget(pixelRanges: ["[-50,-40]", "[40,50]"], bandId: 0);
ResourceHandle? handle = await _imageryLayerView.Highlight(target);

// The handle removes the highlight again.
if (handle is not null)
{
    await handle.Remove();
}
```

## Highlight a pixel rectangle across two bands

<!-- key: dymaptic.GeoBlazor.Components.ImageryLayerView#parameter:Highlight.Options#3 hash: c6a4c81d280ab1b3 -->

```csharp
// ArcGIS: layerView.highlight({ xBandId: 0, yBandId: 3, pixelRanges: new Extent({ … }) }).
// GeoBlazor names the two-band form as its own target type.
var target = new XYBandPixelHighlightTarget(
    xBandId: 0,
    yBandId: 3,
    pixelRanges: new Extent(xmin: 20, xmax: 30, ymin: 210, ymax: 215));

ResourceHandle? handle = await _imageryLayerView.Highlight(target);
```
