## Lock raster ids

<!-- key: dymaptic.GeoBlazor.Model.MosaicRule#property:LockRasterIds#1 hash: 472b2101ec1d6dd0 -->

```csharp
// ArcGIS: mosaicRule.method = "lock-raster". GeoBlazor: the MethodType enum names the same method.
var mosaicRule = new MosaicRule
{
    Method = MethodType.LockRaster,
    LockRasterIds = [32, 454, 14]
};

var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer");

// ArcGIS: layer.mosaicRule = mosaicRule. GeoBlazor awaits the same assignment.
await layer.SetMosaicRule(mosaicRule);
```

## Multidimensional definition

<!-- key: dymaptic.GeoBlazor.Model.MosaicRule#property:MultidimensionalDefinition#1 hash: b62a072f57ff75ed -->

```csharp
var mosaicRule = new MosaicRule
{
    MultidimensionalDefinition =
    [
        new DimensionalDefinition
        {
            VariableName = "Salinity",
            DimensionName = "StdTime",
            // November 30, 2009, in epoch milliseconds.
            Values = new DimensionalDefinitionValues([1259625600000])
        }
    ]
};

var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer");
await layer.SetMosaicRule(mosaicRule);
```

## Viewpoint method

<!-- key: dymaptic.GeoBlazor.Model.MosaicRule#property:Viewpoint#1 hash: bf56ce9e5816b2bd -->

```csharp
// The rasters displayed are the ones closest to this point.
var mosaicRule = new MosaicRule
{
    Method = MethodType.Viewpoint,
    Viewpoint = new Point(longitude: -117.1956, latitude: 34.0572)
};

var layer = new ImageryLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer");
await layer.SetMosaicRule(mosaicRule);
```

## Mosaic rule options

<!-- key: dymaptic.GeoBlazor.Model.MosaicRule#class:MosaicRule#1 hash: 0aeae4f84b21ac7a -->

```csharp
// ArcGIS: new MosaicRule({ ascending: true, method: "center", operation: "last" }).
// GeoBlazor: the same three values, with the method and operation as enums.
var mosaicRule = new MosaicRule
{
    Ascending = true,
    Method = MethodType.Center,
    Operation = OperationType.Last
};
```

## Lock the mosaic to a raster by method

<!-- key: dymaptic.GeoBlazor.Model.MosaicRule#property:Method#1 hash: 5404a8cc505a3303 -->

```csharp
// ArcGIS: mosaicRule.method = "lock-raster". GeoBlazor takes the same method as an enum.
MosaicRule mosaicRule = new() { Method = MethodType.LockRaster };

await imageryLayer.SetMosaicRule(mosaicRule);
```
