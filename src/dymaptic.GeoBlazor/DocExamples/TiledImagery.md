## Multidimensional definition

<!-- key: dymaptic.GeoBlazor.Components.TiledImagery#parameter:MultidimensionalDefinition#2 hash: 561c3d525901f56c -->

```csharp
// Get the layer's multidimensional definition and filter by salinity dimension
var layer = new ImageryTileLayer(
    url: "https://tiledimageservices.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/NLDAS2011_daily_wind_magdir/ImageServer");
var multidimensionalDefinition = await layer.GetMultidimensionalDefinition();
var variableName = "Salinity";

if (multidimensionalDefinition is not null)
{
    // Filter the data by salinity dimension
    foreach (var def in multidimensionalDefinition)
    {
        await def.SetVariableName(variableName);
    }
    await layer.SetMultidimensionalDefinition(multidimensionalDefinition);
    
    // Update the statistics of the layer's stretch renderer
    var renderer = await layer.GetRenderer();
    var serviceRasterInfo = await layer.GetServiceRasterInfo();
    var dimensions = serviceRasterInfo?.MultidimensionalInfo;
    
    // Get the salinity variable's statistics
    var salinity = dimensions?.Variables.FirstOrDefault(v => v.Name == variableName);
    if (renderer is StretchRenderer stretchRenderer && salinity?.Statistics is not null)
    {
        await stretchRenderer.SetCustomStatistics(salinity.Statistics);
        await layer.SetRenderer(stretchRenderer);
    }
}
```

## TimeExtent property

<!-- key: dymaptic.GeoBlazor.Components.TiledImagery#parameter:TimeExtent#2 hash: 10f9b3e2059405cd -->

```razor
@* Set the timeExtent on the layer and useViewTime false. The layer honors its own timeExtent. *@
<ImageryTileLayer Url="https://tiledimageservices.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/NLDAS2011_daily_wind_magdir/ImageServer"
                  UseViewTime="false">
    <TimeExtent Start="@(new DateTime(2014, 5, 18))"
                End="@(new DateTime(2014, 5, 19))" />
</ImageryTileLayer>
```
