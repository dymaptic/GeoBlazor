## Raster data from a portal item

<!-- key: dymaptic.GeoBlazor.Model.RasterData#property:ItemId#1 hash: f3d82b361f0c2568 -->

```csharp
// ArcGIS: new RasterData({ itemId: "my-portal-item-id" }).
var rasterData = new RasterData { ItemId = "my-portal-item-id" };

// A raster data value reaches geoprocessing as a parameter value.
ParameterValueValue parameterValue = rasterData;
```

## Read format from a job result

<!-- key: dymaptic.GeoBlazor.Model.RasterData#property:Format#1 hash: 411f13f8c6d3b9fd -->

```csharp
ParameterValue? parameterValue = await jobInfo.FetchResultData("Output_TIF_GDB");

// ArcGIS: parameterValue.dataType === "raster-data-layer", with the raster data as the value.
if (parameterValue?.Value is RasterData rasterData)
{
    Console.WriteLine(rasterData.Url);    // "https://machine.domain.com/…/_ags_africa_150m.tif"
    Console.WriteLine(rasterData.Format); // "tif"
}
```

## Raster data from a URL

<!-- key: dymaptic.GeoBlazor.Model.RasterData#class:RasterData#1 hash: 6b0e03b9b7040624 -->

```csharp
// ArcGIS: new RasterData({ url: "https://myserver/lake.tif" }).
var rasterData = new RasterData(Url: "https://myserver/lake.tif");
```

## The url and format of a result's raster data

<!-- key: dymaptic.GeoBlazor.Model.RasterData#property:Type#1 hash: eac81a6f9f78a697 -->

```csharp
// ArcGIS: destructures url, format and type from parameterValue.value, then branches on type. GeoBlazor models
// the raster data itself; the image-service-versus-file discriminator is not exposed, so only url and format
// are read here.
// The result value arrives as an object, and the raster arm of it is ParameterValueValue.
RasterData? rasterData = (parameterValue.Value as ParameterValueValue)?.ParameterValueValueRasterData;

if (rasterData?.Url is not null)
{
    Console.WriteLine($"The url of the result is: {rasterData.Url}");
    Console.WriteLine($"The result is a {rasterData.Format} image");
}
```
