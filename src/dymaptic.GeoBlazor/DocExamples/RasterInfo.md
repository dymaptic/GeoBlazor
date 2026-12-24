## Statistics for a stretch renderer from the raster's dimensions

<!-- key: dymaptic.GeoBlazor.Model.RasterInfo#property:MultidimensionalInfo#1 hash: be891c5919054fac -->

```csharp
// ArcGIS: layer.renderer.clone(), then renderer.customStatistics = salinity.statistics. GeoBlazor's renderer
// is a component rather than a plain object, so the statistics are set on it and handed back to the layer.
RasterStretchRenderer renderer = (RasterStretchRenderer)imageryTileLayer.Renderer!;
RasterMultidimensionalInfo? dimensions = imageryTileLayer.ServiceRasterInfo?.MultidimensionalInfo;

RasterMultidimensionalInfoVariable? salinity =
    dimensions?.Variables.FirstOrDefault(variable => variable.Name == variableName);

if (salinity?.Statistics is not null)
{
    renderer.CustomStatistics = [.. salinity.Statistics];
    await imageryTileLayer.SetRenderer(renderer);
}
```

## The raster's attribute table

<!-- key: dymaptic.GeoBlazor.Model.RasterInfo#property:AttributeTable#1 hash: 48381033f732d31f -->

```csharp
// ArcGIS: layer.when(() => layer.serviceRasterInfo.attributeTable.features). GeoBlazor awaits the same raster
// info, which is populated once the layer is ready.
RasterInfo? rasterInfo = await imageryLayer.GetServiceRasterInfo();
Graphic[]? rasterAttributes = rasterInfo?.AttributeTable?.Features;
```
