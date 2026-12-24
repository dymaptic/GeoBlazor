## Create service sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#method:CreateServiceSublayers#1 hash: 0f77769d04c6d672 -->

```csharp
var layer = new MapImageLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer");

await layer.Load();

// ArcGIS also assigns the result to layer.sublayers; GeoBlazor awaits the same call.
Sublayer[]? sublayers = await layer.CreateServiceSublayers();
layer.Sublayers = sublayers;
```

## Find a sublayer by id

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#parameter:FindSublayerById.Id#1 hash: f3a5feaa864528a8 -->

```csharp
var layer = new MapImageLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer");

// ArcGIS: layer.findSublayerById(0). GeoBlazor awaits the same lookup.
Sublayer? sublayer0 = await layer.FindSublayerById(0);

Console.WriteLine(sublayer0?.Title);
```

## Exclude every service sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:Sublayers#3 hash: 01951a4b47320684 -->

```csharp
// An empty sublayer list starts the layer with none of the sublayers the service defines.
var layer = new MapImageLayer
{
    Url = "https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer",
    Sublayers = []
};
```

## Map image layer from a service

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#class:MapImageLayer#2 hash: 045bf9bf3469febd -->

```razor
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        @* The layer joins the map by rendering as a child of Map; no map.add() call is needed. *@
        <MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer" />
    </Map>
</MapView>
```

## Zoom to the layer's full extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:FullExtent#1 hash: 08ff3fc152f90d34 -->

```csharp
// ArcGIS: layer.when(() => view.goTo(layer.fullExtent)). FullExtent is filled in once the layer loads,
// and an Extent is a Geometry, so the same GoTo call takes it.
await view.GoTo(layer.FullExtent!);
```

## Show a subset of sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#class:MapImageLayer#4 hash: 0b231595c668c5cd -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    @* Each Sublayer child names a service sublayer by id, and the list order is the draw order. *@
    <Sublayer SublayerId="3" Visible="false" />
    <Sublayer SublayerId="2" Visible="true" />
    <Sublayer SublayerId="1" Visible="true" />
    <Sublayer SublayerId="0" Visible="true" DefinitionExpression="pop2000 > 100000" />
</MapImageLayer>
```

## Layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:PortalItem#1 hash: 1a77857e1e133949 -->

```razor
@* The portal item id replaces the service URL as the layer's source. *@
<MapImageLayer>
    <PortalItem PortalItemId="caa9bd9da1f4487cb4989824053bb847" />
</MapImageLayer>
```

## Set the service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:Url#1 hash: 1e4fac36f096c656 -->

```csharp
// A Map Service on ArcGIS Server; the URL stops at the MapServer root.
layer.Url = "http://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer";
```

## Load all sublayers, ignoring failures

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#method:LoadAll#1 hash: 5ee4b4f3b57b68ea -->

```csharp
// ArcGIS: loadAll().catch(...).then(...). LoadAll throws when a resource fails, so the catch is C#'s.
// JSException comes from Microsoft.JSInterop.
try
{
    await layer.LoadAll();
}
catch (JSException)
{
    // Ignore any failed resources
}

Console.WriteLine("All loaded");
```

## Fetch an image for the current extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#method:FetchImage#1 hash: 6012ef6da527a785 -->

```csharp
// ArcGIS appends the fetched image to a page element. GeoBlazor hands back the image as an
// ElementReference, so Blazor stays in charge of the DOM.
ElementReference? image = await layer.FetchImage(view.Extent!, 1024, 768);
```

## Hide the first sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:Sublayers#2 hash: 802e1abd87caf096 -->

```csharp
// ArcGIS: layer.findSublayerById(0).visible = false. GeoBlazor awaits the lookup, then sets Visible.
Sublayer? sublayer0 = await layer.FindSublayerById(0);

if (sublayer0 is not null)
{
    sublayer0.Visible = false;
}
```

## Add service tables to the map

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:Subtables#1 hash: 95a426c9b765debb -->

```csharp
// A table in the service is not drawn, so ArcGIS adds each one to map.tables. GeoBlazor creates the table
// layer, then appends it to the map's Tables collection. `map` is the rendered Map component, from @ref.
var layer = new MapImageLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer");

await layer.Load();

foreach (Sublayer subtable in layer.Subtables ?? [])
{
    FeatureLayer? table = await subtable.CreateFeatureLayer();

    if (table is not null)
    {
        map.Tables = [.. map.Tables ?? [], table];
    }
}
```

## Map service layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#class:MapImageLayer#3 hash: b020e45c5b7f91c4 -->

```razor
<MapView Longitude="-118.2437" Latitude="34.0522" Zoom="10">
    <Map>
        @* The portal item points at a map service in ArcGIS Online, so no URL is set on the layer. *@
        <MapImageLayer>
            <PortalItem PortalItemId="8444e275037549c1acab02d2626daaee" />
        </MapImageLayer>
    </Map>
</MapView>
```

## URL of a map service

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#class:MapImageLayer#1 hash: bfb11ea062e648ab -->

```csharp
// The URL shape a map image layer reads: a map service, so it stops at the MapServer root.
var layer = new MapImageLayer
{
    Url = "https://<hostname>/arcgis/rest/services/<service-name>/MapServer"
};
```

## Move a sublayer to the top

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:Sublayers#4 hash: c265a75569791d5f -->

```csharp
// ArcGIS: layer.sublayers.reorder(layer.sublayers.at(3), 0). GeoBlazor has no reorder call, so the list is
// rebuilt in the new order, and the list order is the draw order.
IReadOnlyList<Sublayer>? sublayers = layer.Sublayers;

if (sublayers is not null && sublayers.Count > 3)
{
    Sublayer citiesLayer = sublayers[3];
    layer.Sublayers = [citiesLayer, .. sublayers.Where((_, index) => index != 3)];
}
```

## Find a sublayer by id anywhere in the tree

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:AllSublayers#1 hash: aa437e0b08c0a097 -->

```csharp
// AllSublayers flattens the parent and nested sublayers into one list, which is what allSublayers does.
long tractsId = 5;
Sublayer? tractsSublayer = layer.AllSublayers?.FirstOrDefault(s => s.SublayerId == tractsId);
```

## Limit the layer to one sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:Sublayers#1 hash: e23822bd2180d9b5 -->

```csharp
// Only the first sublayer of the map service is included in the layer.
var layer = new MapImageLayer
{
    Url = "https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer",
    Sublayers = [new Sublayer(sublayerId: 0)]
};
```

## Override a sublayer's renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.MapImageLayer#property:Sublayers#5 hash: ec5a3b3759e3575c -->

```csharp
// The drawing info the service supplies is replaced by a renderer on the sublayer itself.
Sublayer? citiesLayer = layer.Sublayers?.ElementAtOrDefault(3);

if (citiesLayer is not null)
{
    citiesLayer.Renderer = new SimpleRenderer
    {
        Symbol = new SimpleMarkerSymbol { Color = new MapColor("blue"), Size = 3 }
    };
}
```
