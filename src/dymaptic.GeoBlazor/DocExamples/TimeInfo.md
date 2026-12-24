## Measure the temporal extent

<!-- key: dymaptic.GeoBlazor.Model.TimeInfo#property:FullTimeExtent#1 hash: 87f8453ec3b9be6a -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// ArcGIS: const { start, end } = featureLayer.timeInfo.fullTimeExtent. GeoBlazor exposes the same TimeExtent
// on the layer's TimeInfo record, with DateTime start and end.
TimeExtent? fullTimeExtent = layer.TimeInfo?.FullTimeExtent;

if (fullTimeExtent?.Start is DateTime start && fullTimeExtent.End is DateTime end)
{
    TimeSpan range = end - start;
    Console.WriteLine($"The layer's temporal extent is {range.TotalDays} days.");
}
```
