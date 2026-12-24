## Network system layer IDs and URLs

<!-- key: dymaptic.GeoBlazor.Model.NetworkSystemLayers#class:NetworkSystemLayers#1 hash: 0a197e50c4867182 -->

```csharp
// ArcGIS: utilityNetwork.networkSystemLayers. GeoBlazor: the Network component returns the same
// record, where `network` is the rendered <Network> component.
NetworkSystemLayers? systemLayers = await network.GetNetworkSystemLayers();

Console.WriteLine($"Subnetworks table id: {systemLayers?.SubnetworksTableId}");
Console.WriteLine($"Subnetworks table url: {systemLayers?.SubnetworksTableUrl}");
```
