## Unique values with counts

<!-- key: dymaptic.GeoBlazor.Components.Logic.UniqueValues#parameter:GetUniqueValues.Parameters#1 hash: f8f80ec41a64f5af -->

```csharp
// ArcGIS: uniqueValues({ layer, field }).then(response => …). The UniqueValues logic component awaits
// the same call and returns each value with its count.
var layer = new FeatureLayer(portalItem: new PortalItem(portalItemId: "5ce5374a461e45bab714b43ffedf151d"));

UniqueValuesResult? response = await uniqueValues.GetUniqueValues(layer: layer, field: "Candidate");

foreach (UniqueValueCountInfo info in response?.UniqueValueInfos ?? [])
{
    Console.WriteLine($"CANDIDATE: {info.Value} # OF CAMPAIGN STOPS: {info.Count}");
}
```
