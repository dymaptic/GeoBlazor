## Imagery tile layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#class:ImageryTileLayer#1 hash: 91318c215c3c79f3 -->

```razor
<MapView Longitude="-79.4" Latitude="43.7" Zoom="10">
    <Map>
        @* A tiled image service, not a dynamic image service. *@
        <ImageryTileLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer" />
    </Map>
</MapView>
```

## Band ids

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#class:ImageryTileLayer#3 hash: 2b935649352d5b40 -->

```razor
<MapView Longitude="-63" Latitude="-16" Zoom="8">
    <Map>
        @* Bands 3, 2 and 1 render as red, green and blue: the natural-color Landsat combination. *@
        <ImageryTileLayer
            Url="https://ss6imagery.arcgisonline.com/imagery_sample/landsat8/Bolivia_LC08_L1TP_001069_20190719_MS.tiff"
            BandIds="@([3, 2, 1])" />
    </Map>
</MapView>
```

## Imagery tile layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#class:ImageryTileLayer#2 hash: 3a8397f3cb785e87 -->

```razor
<MapView Longitude="-79.4" Latitude="43.7" Zoom="10">
    <Map>
        @* ArcGIS: portalItem: { id: "..." }. The portal item carries the service the layer reads. *@
        <ImageryTileLayer>
            <PortalItem PortalItemId="1fb9eae319e54c74a13e2a8135015c41" />
        </ImageryTileLayer>
    </Map>
</MapView>
```

## Samples along a polyline

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#parameter:GetSamples.RequestOptions#1 hash: 595f8f8865b41fe9 -->

```csharp
// ArcGIS passes one ImageSampleParameters object; GeoBlazor takes the same options as arguments.
var polyline = new Polyline([[new MapPoint(-79.5, 43.6), new MapPoint(-79.3, 43.8)]]);

ImageSampleResult? results = await layer.GetSamples(
    geometry: polyline,
    interpolation: RasterInterpolation.Nearest,
    // In the units of the geometry's spatial reference.
    sampleDistance: 30,
    returnFirstValueOnly: false,
    outFields: ["*"]);

Console.WriteLine($"{results?.Samples?.Length ?? 0} samples taken along the line");
```

## Subset to a single time slice

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#class:ImageryTileLayer#8 hash: 69adc4063a7abb04 -->

```csharp
var subset = new MultidimensionalSubset
{
    SubsetDefinitions =
    [
        new DimensionalDefinition
        {
            VariableName = "wind_magdir",
            DimensionName = "StdTime",
            // October 1 to October 31, 2014, in epoch milliseconds.
            Values = new DimensionalDefinitionValues([1317427200000, 1320019200000]),
            // A slice keeps the instant, not the range, so callers cannot reach data outside October.
            IsSlice = true
        }
    ]
};

// ArcGIS assigns layer.multidimensionalSubset = subset; GeoBlazor awaits the setter.
await layer.SetMultidimensionalSubset(subset);
```

## Depth dimension from a slider

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#class:ImageryTileLayer#7 hash: 7a9d5ee93449dcbc -->

```csharp
// ArcGIS debounces the depth slider and then rewrites the StdZ value inside
// layer.multidimensionalDefinition. GeoBlazor has no slider watcher, so the same update is a method
// the slider calls, and the definition list is read and written through awaited methods.
static async Task SetDepth(ImageryTileLayer layer, double depth)
{
    List<DimensionalDefinition> definitions = (await layer.GetMultidimensionalDefinition())?.ToList() ?? [];
    DimensionalDefinition? depthDefinition =
        definitions.FirstOrDefault(definition => definition.DimensionName == "StdZ");

    if (depthDefinition is null) return;

    depthDefinition.Values = new DimensionalDefinitionValues([depth]);

    await layer.SetMultidimensionalDefinition(definitions);
}
```

## One time slice at one depth

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#property:MultidimensionalDefinition#1 hash: d976ff111999aa34 -->

```csharp
var layer = new ImageryTileLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/ScientificData/SeaTemperature/ImageServer");

// Both dimensions are named, so the layer shows one date at one depth: April 7, 2014 at -5000 meters.
// ArcGIS assigns layer.multidimensionalDefinition; GeoBlazor awaits the setter.
await layer.SetMultidimensionalDefinition(
[
    new DimensionalDefinition
    {
        VariableName = "water_temp",
        DimensionName = "StdTime",
        // April 7, 2014, in epoch milliseconds.
        Values = new DimensionalDefinitionValues([1396828800000])
    },
    new DimensionalDefinition
    {
        VariableName = "water_temp",
        DimensionName = "StdZ",
        Values = new DimensionalDefinitionValues([-5000])
    }
]);
```

## Imagery tile layer from a CoverageJSON file

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#class:ImageryTileLayer#4 hash: daddc18d56404177 -->

```razor
<MapView Longitude="-10" Latitude="40" Zoom="5">
    <Map>
        @* A tile layer reads a hosted CoverageJSON file the same way it reads an image service; point
           the URL at your own .covjson file. *@
        <ImageryTileLayer Url="https://example.com/coverage.covjson" />
    </Map>
</MapView>
```

## Subset to a date range

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#property:MultidimensionalSubset#1 hash: e70b27829351602a -->

```csharp
// A subset hides the rest of the service's time dimension from the client.
var subset = new MultidimensionalSubset
{
    SubsetDefinitions =
    [
        new DimensionalDefinition
        {
            VariableName = "wind_magdir",
            DimensionName = "StdTime",
            // January 1 to January 19, 2011, in epoch milliseconds.
            Values = new DimensionalDefinitionValues([1293876000000, 1295395200000]),
            // False keeps both ends of the range reachable.
            IsSlice = false
        }
    ]
};

// ArcGIS assigns layer.multidimensionalSubset = subset; GeoBlazor awaits the setter.
await layer.SetMultidimensionalSubset(subset);
```

## Switch the variable and refresh the renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryTileLayer#property:MultidimensionalDefinition#2 hash: e92256d81614ffb8 -->

```csharp
// ArcGIS rewrites variableName on every definition, then clones the stretch renderer so it can carry
// the new variable's statistics. GeoBlazor has no renderer clone, so this shows the definition half.
IReadOnlyList<DimensionalDefinition> definitions = await layer.GetMultidimensionalDefinition() ?? [];

foreach (DimensionalDefinition definition in definitions)
{
    definition.VariableName = "Salinity";
}

await layer.SetMultidimensionalDefinition(definitions);
```
