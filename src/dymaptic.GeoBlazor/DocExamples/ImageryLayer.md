## Multidimensional subset

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#class:ImageryLayer#3 hash: 73a932ca36f91fd1 -->

```csharp
var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer");

var subset = new MultidimensionalSubset
{
    // An extent covering California.
    AreaOfInterest = new Extent(-12195369.68, -14166833.51, 5336486.80, 3047044.93),
    SubsetDefinitions =
    [
        new DimensionalDefinition
        {
            VariableName = "Vector-MagDir",
            DimensionName = "StdTime",
            // October 1 to October 31, 2014, in epoch milliseconds.
            Values = new DimensionalDefinitionValues([1412121600000, 1414713600000])
        }
    ]
};

// ArcGIS assigns layer.multidimensionalSubset = subset; GeoBlazor awaits the setter.
await layer.SetMultidimensionalSubset(subset);
```

## Redraw

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#method:Redraw#1 hash: a646366f70ccf56a -->

```csharp
var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer");

// The pixel filter is a C# callback on the layer, and Redraw runs it again over the cached imagery.
await layer.Redraw();
```

## Service version

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:Version#1 hash: 2acf8df53eea9af3 -->

```csharp
var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer");

await layer.Load();

// GeoBlazor reads a server-backed property through an async getter, so the call is awaited.
Console.WriteLine($"Image service version: {await layer.GetVersion()}");
```

## Raster fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:RasterFields#2 hash: 1011ff65ad992613 -->

```csharp
var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer");

await layer.Load();

IReadOnlyList<Field>? rasterFields = await layer.GetRasterFields();

foreach (Field field in rasterFields ?? [])
{
    Console.WriteLine(field.Name);
}
```

## Subset by area, time, and depth

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:MultidimensionalSubset#1 hash: 02e756e492405343 -->

```csharp
var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/ScientificData/SeaTemperature/ImageServer");

var subset = new MultidimensionalSubset
{
    // An extent over the Atlantic, in Web Mercator.
    AreaOfInterest = new Extent(xmax: 3041935.5384527617, xmin: -10166382.94922227,
        ymax: 12406741.274438996, ymin: -5908793.695137047,
        spatialReference: new SpatialReference(wkid: 102100)),
    SubsetDefinitions =
    [
        new DimensionalDefinition
        {
            VariableName = "water_temp",
            DimensionName = "StdTime",
            // April 7 to April 18, 2014, in epoch milliseconds.
            Values = new DimensionalDefinitionValues([1396828800000, 1397779200000])
        },
        new DimensionalDefinition
        {
            VariableName = "water_temp",
            DimensionName = "StdZ",
            // 500 meters below the surface, up to the surface itself.
            Values = new DimensionalDefinitionValues([-500, 0])
        }
    ]
};

// ArcGIS assigns layer.multidimensionalSubset = subset; GeoBlazor awaits the setter.
await layer.SetMultidimensionalSubset(subset);
```

## Preset renderer by name

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:ActivePresetRendererName#1 hash: 1d5d7af8ac872165 -->

```csharp
// The service publishes named preset renderers, and naming one applies it to the layer.
// ArcGIS calls this activePresetRenderer; GeoBlazor names the property ActivePresetRendererName.
await layer.SetActivePresetRendererName("temperatureRenderer");
```

## Popup from the clicked pixel

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:PopupTemplate#1 hash: 37c0df18ded9e0c5 -->

```csharp
// ArcGIS assigns layer.popupTemplate = { ... }; GeoBlazor awaits the setter.
await layer.SetPopupTemplate(new PopupTemplate
{
    Title = "Sea Surface Temperature",
    // The Raster placeholder reads the value of the pixel that was clicked.
    Content = "{Raster.ServicePixelValue}° Celsius"
});
```

## Depth dimension from a slider

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#class:ImageryLayer#2 hash: 3efb9881487075de -->

```csharp
// ArcGIS wires depthSlider.on(["thumb-change", "thumb-drag"], ...) and rewrites the StdZ value inside
// layer.mosaicRule.multidimensionalDefinition. GeoBlazor has no slider watcher, so the same update is
// a method the slider calls. MosaicRule is a record, so the change replaces it.
static async Task SetDepth(ImageryLayer layer, double depth)
{
    MosaicRule? mosaicRule = await layer.GetMosaicRule();
    if (mosaicRule is null) return;

    List<DimensionalDefinition> definitions = mosaicRule.MultidimensionalDefinition?.ToList() ?? [];
    DimensionalDefinition? depthDefinition =
        definitions.FirstOrDefault(definition => definition.DimensionName == "StdZ");

    if (depthDefinition is null) return;

    depthDefinition.Values = new DimensionalDefinitionValues([depth]);

    await layer.SetMosaicRule(mosaicRule with { MultidimensionalDefinition = definitions });
}
```

## Colorize with a raster function

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:RasterFunction#2 hash: 3f0f927150014664 -->

```csharp
var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/ScientificData/SeaTemperature/ImageServer");

// ArcGIS chains a Stretch function into a Colormap by nesting one RasterFunction inside the other's
// functionArguments. GeoBlazor's FunctionArguments is a Dictionary<string, string>, so the colormap is
// applied to the service's own $$ raster rather than to a nested stretch result. OutputPixelType has no
// members yet, so the sample's u8 output type stays at the service default.
var colorFunction = new RasterFunction
{
    FunctionName = "Colormap",
    FunctionArguments = new Dictionary<string, string>
    {
        // $$ is the entire image service.
        ["Raster"] = "$$",
        ["ColorrampName"] = "Temperature"
    }
};

// ArcGIS assigns layer.rasterFunction = colorFunction; GeoBlazor awaits the setter.
await layer.SetRasterFunction(colorFunction);
```

## Samples along a polyline

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#parameter:GetSamples.RequestOptions#1 hash: 406d0686dce46882 -->

```csharp
// ArcGIS passes one ImageSampleParameters object; GeoBlazor takes the same options as arguments.
var polyline = new Polyline([[new MapPoint(-79.5, 43.6), new MapPoint(-79.3, 43.8)]]);

ImageSampleResult? samples = await layer.GetSamples(
    geometry: polyline,
    pixelSize: new Point(x: 12, y: 12),
    interpolation: RasterInterpolation.Nearest,
    // In the units of the geometry's spatial reference.
    sampleDistance: 30,
    returnFirstValueOnly: false,
    outFields: ["*"]);

foreach (ImageSample sample in samples?.Samples ?? [])
{
    Console.WriteLine(sample.Location?.Longitude);
}
```

## Area and perimeter of the visible image

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#parameter:MeasureAreaAndPerimeter.RequestOptions#1 hash: 52828147dc600dd3 -->

```csharp
// ArcGIS builds an ImageAreaParameters object; GeoBlazor takes the units as arguments.
ImageAreaResult? result = await layer.MeasureAreaAndPerimeter(
    geometry: await mapView.GetExtent(),
    areaUnit: ImageAreaUnit.SquareKilometers,
    linearUnit: ImageAreaParametersLinearUnit.Kilometers);

Console.WriteLine($"Area: {result?.Area?.Value} square kilometers, perimeter: {result?.Perimeter?.Value} kilometers");
```

## Histograms for the current view

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#parameter:ComputeHistograms.RequestOptions#1 hash: 607338dc06e5baf7 -->

```csharp
// Match the view's own resolution so the histogram covers exactly what is on screen.
var pixelSize = new Point(x: mapView.Resolution, y: mapView.Resolution,
    spatialReference: await mapView.GetSpatialReference());

// ArcGIS passes an ImageHistogramParameters object; GeoBlazor takes the same values as arguments.
HistogramsResult? results = await layer.ComputeHistograms(
    geometry: await mapView.GetExtent(),
    pixelSize: pixelSize);

Console.WriteLine($"histograms and stats: {results?.Histograms.Count}");
```

## Volume between two extents

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#parameter:CalculateVolume.RequestOptions#1 hash: 74cd911ed1d94330 -->

```csharp
// ArcGIS passes an ImageVolumeParameters object; GeoBlazor takes the same values as arguments.
ImageVolumeResult? result = await layer.CalculateVolume(
    baseType: BaseType.Constant,
    constantZ: 1,
    geometries:
    [
        new Extent(xmax: 1451000, xmin: 1450000, ymax: 541000, ymin: 540000,
            spatialReference: new SpatialReference(wkid: 2264)),
        new Extent(xmax: 1451000, xmin: 1450500, ymax: 541000, ymin: 540000,
            spatialReference: new SpatialReference(wkid: 2264))
    ]);

Console.WriteLine($"{result?.Volumes?.Length ?? 0} volume(s) calculated");
```

## Rasters that match a query

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#parameter:QueryRasters.RequestOptions#1 hash: 94faa4dd58d3106e -->

```csharp
// ArcGIS passes a Query object to queryRasters(); GeoBlazor takes the same Query record.
var query = new Query { Where = "LowPS <= 30" };

FeatureSet? response = await layer.QueryRasters(query);

// A FeatureSet comes back when rasters match, with the rasters as its features.
Console.WriteLine($"{response?.Features?.Length ?? 0} rasters matched");
```

## Look up a field by name

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:FieldsIndex#1 hash: c0bf6edd07e40582 -->

```csharp
// The index answers case-insensitively, so "OBjecTID" finds the ObjectID field.
if (await layer.GetFieldsIndex() is { } fieldsIndex)
{
    object? field = await fieldsIndex.Get("OBjecTID");
    Console.WriteLine($"fieldsIndex: {field}");
}
```

## Statistics alongside the histograms

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#parameter:ComputeStatisticsHistograms.RequestOptions#1 hash: c64d089f6e0ef089 -->

```csharp
// ArcGIS passes an ImageHistogramParameters object; GeoBlazor takes the same values as arguments.
ImageServiceStatisticsHistogramsResult? results = await layer.ComputeStatisticsHistograms(
    geometry: await mapView.GetExtent(),
    pixelSize: new Point(x: mapView.Resolution, y: mapView.Resolution,
        spatialReference: await mapView.GetSpatialReference()));

Console.WriteLine($"{results?.Histograms.Length ?? 0} histograms, {results?.Statistics.Length ?? 0} statistics");
```

## Imagery layer from an image service

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#property:Url#1 hash: c7da35b0d1e123c7 -->

```razor
<MapView Longitude="-80.84" Latitude="35.23" Zoom="11">
    <Map>
        @* The URL must point at an image service, not a map service. *@
        <ImageryLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/CharlotteLAS/ImageServer" />
    </Map>
</MapView>
```

## Count the rasters a query matches

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#parameter:QueryRasterCount.RequestOptions#1 hash: e22c10ee1bb55c3f -->

```csharp
var query = new Query { Where = "LowPS <= 30" };

// ArcGIS: layer.queryRasterCount(query).then(result => ...). GeoBlazor returns the count directly.
int? result = await layer.QueryRasterCount(query);

Console.WriteLine($"queryRasterCount: {result}");
```

## Time slider from the layer's time dimension

<!-- key: dymaptic.GeoBlazor.Components.Layers.ImageryLayer#class:ImageryLayer#1 hash: ec5e6d8a586921d5 -->

```csharp
// ArcGIS resolves viewElement.whenLayerView(layer) and then scripts a TimeSlider in the DOM.
// GeoBlazor's TimeSliderWidget takes the same settings, so the stop dates are read straight from the
// layer's time dimension once it has loaded.
await layer.Load();

List<DateTime> windDates = layer.MultidimensionalInfo?.Variables.FirstOrDefault()
    ?.Dimensions?.FirstOrDefault()
    ?.Values?.Select(values => DateTime.UnixEpoch.AddMilliseconds(values.First())).ToList() ?? [];

var timeSlider = new TimeSliderWidget
{
    Mode = TimeSliderMode.Instant,
    FullTimeExtent = new TimeExtent(windDates[0], windDates[^1]),
    Stops = new StopsByDates(windDates),
    Position = OverlayPosition.BottomRight
};
```
