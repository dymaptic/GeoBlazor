## Remap and colormap raster functions

<!-- key: dymaptic.GeoBlazor.Components.RasterFunction#class:RasterFunction#1 hash: 25d6e86e2dca9e2e -->

```csharp
// The first function remaps pixel values; the second colors the output it produces.
// GeoBlazor passes the argument names and values the service expects as string pairs.
var remap = new RasterFunction(
    functionName: "Remap",
    outputPixelType: OutputPixelType.U8);

remap.FunctionArguments = new Dictionary<string, string>
{
    ["InputRanges"] = "[-3,10,11,37]",
    ["OutputValues"] = "[1,2]",
    ["Raster"] = "$$"
};

var colormap = new RasterFunction(functionName: "Colormap");
colormap.FunctionArguments = new Dictionary<string, string>
{
    ["Colormap"] = "[[1,255,0,0],[2,0,255,0]]",
    ["Raster"] = remap.RasterFunctionDefinition ?? string.Empty
};

await imageLayer.SetRasterFunction(colormap);
```

## NDVI and colormap raster functions

<!-- key: dymaptic.GeoBlazor.Components.RasterFunction#class:RasterFunction#2 hash: e2533b9966415c6d -->

```csharp
// ArcGIS builds both functions with the rasterFunctionUtils helpers. GeoBlazor has no such
// helpers, so the two functions are written out and chained.
var ndvi = new RasterFunction(
    functionName: "BandArithmetic",
    functionArguments: new Dictionary<string, string>
    {
        ["Method"] = "NDVI",
        ["BandIndexes"] = "4 3",
        ["ScientificOutput"] = "false"
    });

var colormap = new RasterFunction(
    functionName: "Colormap",
    functionArguments: new Dictionary<string, string>
    {
        ["ColorRamp"] = "NDVI3",
        ["Raster"] = ndvi.RasterFunctionDefinition ?? string.Empty
    });

await layer.SetRasterFunction(colormap);
```

## Raster function arguments

<!-- key: dymaptic.GeoBlazor.Components.RasterFunction#property:FunctionArguments#1 hash: dbf2eed3a990c13a -->

```csharp
// ArcGIS assigns an object of function arguments; GeoBlazor takes the same pairs as strings.
rasterFunction.FunctionArguments = new Dictionary<string, string>
{
    ["Azimuth"] = "215.0",
    ["Altitude"] = "75.0",
    ["ZFactor"] = "0.3"
};
```

## Raster function name and label

<!-- key: dymaptic.GeoBlazor.Components.RasterFunction#property:FunctionName#1 hash: ab2393f564fd4036 -->

```csharp
// ArcGIS: rasterFunction.functionName = "Stretched" and name = "GrayScale".
rasterFunction.FunctionName = "Stretched";
rasterFunction.Name = "GrayScale";
```
