## Validate a network topology

<!-- key: dymaptic.GeoBlazor.Model.ValidateNetworkTopologyParameters#class:ValidateNetworkTopologyParameters#1 hash: 7853e056352bacc7 -->

```csharp
// ArcGIS: network.submitTopologyValidationJob(new ValidateNetworkTopologyParameters({ … })).
// GeoBlazor builds the same request record; Network.SubmitTopologyValidationJob takes the
// ValidateTopologyProperties record for the identical set of properties.
ValidateNetworkTopologyParameters parameters = new()
{
    ValidateArea = new Extent(
        xmax: 531454.2759999996,
        xmin: 470789.0888,
        ymax: 3639864.802100001,
        ymin: 3597733.2051,
        spatialReference: new SpatialReference(26911)),
    GdbVersion = "sde.DEFAULT",
    SessionID = "{7865BAA6-ED9C-4346-9F72-894A49E10C73}",
    ValidationType = ValidationType.Rebuild,
    ValidationSet =
    [
        new ValidationSetItemJSON(["{7865BAA6-ED9C-4346-9F72-894A49E10C73}"], 4134325151)
    ]
};
```
