## Vector tile layer from a vector tile service

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#1 hash: 51fbc1b61758b13e -->

```razor
@* ArcGIS loads the class with $arcgis.import(); GeoBlazor's component is already there. *@
<MapView Longitude="0" Latitude="20" Zoom="2">
    <Map>
        <VectorTileLayer Url="https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer" />
    </Map>
</MapView>
```

## Vector tile layer from a style endpoint

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#2 hash: 15bef6fe6c8e3e00 -->

```razor
@* A url that ends in a style document is read as a style, not as a tile service. *@
<VectorTileLayer Url="https://www.arcgis.com/sharing/rest/content/items/4cf7e1fb9f254dcda9c8fbadb15cf0f8/resources/styles/root.json" />
```

## Vector tile layer from a TileJSON source

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#3 hash: 4ec28c027cf1186c -->

```razor
@* The f=tilejson query makes the endpoint answer with a TileJSON document. *@
<VectorTileLayer Url="https://your-tile-json-url?f=tilejson" />
```

## Vector tile layer from a portal item that carries a style

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#4 hash: dbaf60058f376412 -->

```razor
@* The charted territory style, from its portal item. *@
<MapView Longitude="0" Latitude="20" Zoom="2">
    <Map>
        <VectorTileLayer>
            <PortalItem PortalItemId="1c365daf37a744fbad748b67aa69dac8" />
        </VectorTileLayer>
    </Map>
</MapView>
```

## Vector tile layer from an inline style

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#5 hash: b7764c19fa821ce0 -->

```csharp
// ArcGIS takes the style as an object; GeoBlazor takes the same document as JSON text.
const string style = """
    {
      "version": 8,
      "glyphs": "glyphsUrl/{fontstack}/{range}.pbf",
      "sprite": "spritesUrl/sprites/sprite",
      "sources": {
        "esri": {
          "type": "vector",
          "url": "https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer"
        }
      },
      "layers": []
    }
    """;

var layer = new VectorTileLayer(style: style);
```

## Replace a portal item's style

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#6 hash: 4d6e402fec281b83 -->

```razor
<VectorTileLayer @ref="layer">
    <PortalItem PortalItemId="7675d44bb1e4428aa2c30a9b68f97822" />
</VectorTileLayer>

@code {
    private VectorTileLayer? layer;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || layer is null)
        {
            return;
        }

        // Swap the mid-century style for the modern antique one.
        await layer.LoadStyle("https://www.arcgis.com/sharing/rest/content/items/effe3475f05a4d608e66fd6eeb2113c0/resources/styles/root.json");
    }
}
```

## Style layer properties at once

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#7 hash: 71c4f8f26e2b3d24 -->

```csharp
// ArcGIS reads and writes live property objects; GeoBlazor passes both as JSON text.
string? layoutProperties = await vtLayer.GetLayoutProperties("Admin0 point/large");

if (layoutProperties is not null)
{
    await vtLayer.SetLayoutProperties("Admin0 point/large",
        layoutProperties.Replace("\"text-transform\": \"none\"", "\"text-transform\": \"uppercase\""));
}

string? paintProperties = await vtLayer.GetPaintProperties("Marine area/1");

if (paintProperties is not null)
{
    await vtLayer.SetPaintProperties("Marine area/1",
        paintProperties.Replace("\"fill-color\": \"#000000\"", "\"fill-color\": \"#93cfc7\""));
}
```

## Edit, delete and add style layers

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#class:VectorTileLayer#8 hash: 82e4efc03881bb6a -->

```csharp
// A style layer comes back as JSON, so a paint or layout change is an edit of that text.
string? styleLayer = await layer.GetStyleLayer("City small scale/x large admin0 capital");

if (styleLayer is not null)
{
    await layer.SetStyleLayer(styleLayer);
}

// Removing a style layer drops it from the style.
await layer.DeleteStyleLayer("Marine areas");

// A new style layer goes in by index, and 0 puts it on top of the existing style.
const string newStyleLayer = """{ "id": "my-layer", "type": "fill" }""";
await layer.SetStyleLayer(newStyleLayer, 0);
```

## Style layer from its id

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:Style#1 hash: fbcb3fa266de45dd -->

```csharp
// ArcGIS takes the style as an object; GeoBlazor takes the same document as JSON text.
var vtlLayer = new VectorTileLayer(style: """
    {
      "version": 8,
      "sources": {
        "esri": { "type": "vector", "url": "https://VectorTileServiceURL" }
      },
      "layers": []
    }
    """);
```

## Vector tile service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:Url#1 hash: c4a07530fd3c7f8e -->

```razor
<VectorTileLayer Url="https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer" />
```

## Style endpoint URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:Url#2 hash: 1ec1e32cde130c2a -->

```razor
@* The Esri colored pencil style, referenced by its style document. *@
<VectorTileLayer Url="https://www.arcgis.com/sharing/rest/content/items/4cf7e1fb9f254dcda9c8fbadb15cf0f8/resources/styles/root.json" />
```

## TileJSON source URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:Url#3 hash: 13427c2fc9c171c7 -->

```razor
@* A TileJSON document describes the tiles, so the layer needs no style of its own. *@
<VectorTileLayer Url="https://your-tile-json-url?f=tilejson" />
```

## API key for a protected service

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:ApiKey#1 hash: c352ca74092e4813 -->

```razor
<VectorTileLayer Url="https://example.com/arcgis/rest/services/Protected/VectorTileServer"
                 ApiKey="YOUR_API_KEY" />
```

## Refresh interval

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:RefreshInterval#1 hash: e2318c788ef189f8 -->

```razor
@* A refresh interval of 15 means the layer re-requests tiles every 15 minutes. *@
<VectorTileLayer Url="https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer"
                 RefreshInterval="15" />
```

## Portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:PortalItem#1 hash: ac47bf5bf9ef99f0 -->

```razor
<VectorTileLayer>
    <PortalItem PortalItemId="4cf7e1fb9f254dcda9c8fbadb15cf0f8" />
</VectorTileLayer>
```

## Zoom to the layer's initial extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#property:InitialExtent#1 hash: 934db3373d85924f -->

```csharp
// ArcGIS: view.whenLayerView(layer) then view.goTo(layer.initialExtent).
// GeoBlazor reads the extent and moves the view with GoTo.
Extent? initialExtent = await layer.GetInitialExtent();

if (initialExtent is not null)
{
    await view.GoTo(initialExtent);
}
```

## Read a style layer's visibility

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:GetStyleLayerVisibility.LayerId#1 hash: 8e02ef13c5822bba -->

```csharp
// The visibility of the grassland style layer inside the style.
Visibility? layerVisibility = await layer.GetStyleLayerVisibility("landcover/grassland");

Console.WriteLine(layerVisibility);
```

## Hide a style layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:SetStyleLayerVisibility.Visibility#1 hash: cd0cd66978ca4962 -->

```csharp
// "none" hides the style layer; the view then draws nothing for it.
await layer.SetStyleLayerVisibility("landcover/grassland", Visibility.None);
```

## Delete a style layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:DeleteStyleLayer.LayerId#1 hash: dec18f69d9590d46 -->

```csharp
// Removes the style layer from the layer's style.
await layer.DeleteStyleLayer("landcover/grassland");
```

## Layout properties as JSON

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:SetLayoutProperties.Layout#1 hash: 4838f8fced415c24 -->

```csharp
// ArcGIS hands back a live object it can mutate; GeoBlazor passes the properties as JSON text, so the
// document is read, changed and written back.
string? layoutProperties = await vtLayer.GetLayoutProperties("Admin0 point/large");

if (layoutProperties is not null)
{
    await vtLayer.SetLayoutProperties("Admin0 point/large",
        layoutProperties.Replace("\"text-transform\": \"none\"", "\"text-transform\": \"uppercase\""));
}
```

## Paint properties as JSON

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:SetPaintProperties.Painter#1 hash: debe3666d570fb78 -->

```csharp
// The painter, like the layout, is JSON text rather than a mutable object.
string? paintProperties = await vtLayer.GetPaintProperties("Marine area/1");

if (paintProperties is not null)
{
    await vtLayer.SetPaintProperties("Marine area/1",
        paintProperties.Replace("\"fill-color\": \"#000000\"", "\"fill-color\": \"#93cfc7\""));
}
```

## Set a style layer without moving it

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:SetStyleLayer.Index#1 hash: 9dbd3ecde364f5fb -->

```csharp
// Without an index the layer keeps its place in the style and only its properties change.
string? styleLayer = await layer.GetStyleLayer("City small scale/x large admin0 capital");

if (styleLayer is not null)
{
    await layer.SetStyleLayer(styleLayer);
}
```

## Sprite source from a url

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:SetSpriteSource.Options#1 hash: 99007c4693b5df7e -->

```csharp
// ArcGIS passes a { type: "url" } object; GeoBlazor has a record for that shape.
SpriteSource? result = await vtLayer.SetSpriteSource(
    new SpriteSourceUrlInfo(SpriteUrl: "link-to-your-sprite-source", PixelRatio: 2));

Console.WriteLine($"setSpriteSource results {result}");
```

## Sprite source from image info

<!-- key: dymaptic.GeoBlazor.Components.Layers.VectorTileLayer#parameter:SetSpriteSource.Options#2 hash: 330d6ac5156735e4 -->

```csharp
// Sprite images fetched by the app go in as image info, one entry per pixel ratio.
SpriteSource? result = await vtLayer.SetSpriteSource(
    new SpriteSourceImageInfo(PixelRatio: 2, SpriteUrl: "spritesUrl/sprites/sprite"));

Console.WriteLine($"setSpriteInfo results {result}");
```
