## Basemap from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Basemap#class:Basemap#1 hash: 76cabe3f290ce044 -->

```razor
@* The portal item has to be a web map. *@
<Basemap>
    <PortalItem PortalItemId="8dda0e7b5e2d4fafa80132d59122268c" />
</Basemap>
```

## Basemap from a basemap id

<!-- key: dymaptic.GeoBlazor.Components.Basemap#class:Basemap#2 hash: a45c4602689e501c -->

```razor
@* ArcGIS: Basemap.fromId("topo-vector"). GeoBlazor names the basemap style instead of taking a
   well-known basemap id. *@
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
</Basemap>
```

## Basemap from the basemap styles service

<!-- key: dymaptic.GeoBlazor.Components.Basemap#class:Basemap#3 hash: b8e63cc7052bcf3c -->

```razor
@* A style id from the basemap styles service, with place labels in Spanish. *@
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisOutdoor" Language="es" />
</Basemap>
```

## Basemap from third-party tiles

<!-- key: dymaptic.GeoBlazor.Components.Basemap#class:Basemap#4 hash: c5980c47e0349e5d -->

```razor
@* ArcGIS sets baseLayers and referenceLayers arrays. GeoBlazor adds a layer as a child and puts it in
   referenceLayers when IsBasemapReferenceLayer is true. Reference layers draw over the base layers and
   every other layer in the map, which is how a label tile set sits on top of a base tile set. *@
<Basemap Title="Third-party tiles" BasemapId="third-party">
    <WebTileLayer UrlTemplate="https://tiles.example.com/{level}/{col}/{row}.png" />
    <WebTileLayer UrlTemplate="https://labels.example.com/{level}/{col}/{row}.png"
                  IsBasemapReferenceLayer="true" />
</Basemap>
```

## Basemap from a dynamic map service

<!-- key: dymaptic.GeoBlazor.Components.Basemap#class:Basemap#5 hash: 167285106b903dea -->

```razor
@* A MapImageLayer over a dynamic MapServer works as a basemap. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <Basemap Title="basemap" BasemapId="basemap">
            <MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer"
                           Title="Basemap" />
        </Basemap>
    </Map>
</MapView>
```

## Load all basemap resources

<!-- key: dymaptic.GeoBlazor.Components.Basemap#method:LoadAll#1 hash: d3c83501bdb5d7b1 -->

```csharp
var basemap = new Basemap(style: new BasemapStyle(BasemapStyleName.ArcgisTopographic));

// ArcGIS: basemap.loadAll().catch(…).then(…). GeoBlazor awaits the same call; a resource that fails to
// load surfaces as an exception, so catch it to ignore that failure.
try
{
    await basemap.LoadAll();
}
catch (Exception)
{
    // Ignore any failed resources.
}
```

## Custom basemap id

<!-- key: dymaptic.GeoBlazor.Components.Basemap#property:BasemapId#1 hash: e98a2d7b1e67d419 -->

```razor
@* ArcGIS: new Basemap({ baseLayers: layers, title: "Custom Basemap", id: "myBasemap" }).
   GeoBlazor takes the layers as children and the id through BasemapId. *@
<Basemap Title="Custom Basemap" BasemapId="myBasemap">
    <FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3" />
</Basemap>
```

## Basemap style with French labels

<!-- key: dymaptic.GeoBlazor.Components.Basemap#property:Style#1 hash: c0b783d2431db9df -->

```razor
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisStreets" Language="fr" />
</Basemap>
```

## Basemap style with places

<!-- key: dymaptic.GeoBlazor.Components.Basemap#property:Style#2 hash: 63a2bf2797dc7e8c -->

```razor
@* Places.All turns on the place labels the style ships with. *@
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisNavigation" Places="BasemapStylePlace.All" />
</Basemap>
```
