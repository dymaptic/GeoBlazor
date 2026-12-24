## Validate topology inside an extent

<!-- key: dymaptic.GeoBlazor.Results.ValidateNetworkTopologyResult#class:ValidateNetworkTopologyResult#1 hash: ceb0b263d6722674 -->

```csharp
var extent = new Extent(xmin: 470789.0888, ymin: 3597733.2051, xmax: 531454.2759999996, ymax: 3639864.802100001,
    spatialReference: new SpatialReference(wkid: 26911, latestWkid: 26911));

// ArcGIS calls network.validateTopology. GeoBlazor returns the same result record from the utility network.
ValidateNetworkTopologyResult? result = await utilityNetwork.ValidateTopology(extent);
```
