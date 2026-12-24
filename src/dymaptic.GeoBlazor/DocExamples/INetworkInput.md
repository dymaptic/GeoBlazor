## Facilities as a feature set

<!-- key: dymaptic.GeoBlazor.Interfaces.INetworkInput#class:INetworkInput#1 hash: 70c50a3ba3f39ff9 -->

```csharp
// Graphics carry their attributes in an AttributesDictionary.
var facilities = new FeatureSet(
    Features:
    [
        new Graphic(new Point(x: -122.4079, y: 37.78356),
            attributes: new AttributesDictionary(new Dictionary<string, object?>
            {
                ["Name"] = "Fire Station 34",
                ["Attr_TravelTime"] = 4
            })),
        new Graphic(new Point(x: -122.404, y: 37.782),
            attributes: new AttributesDictionary(new Dictionary<string, object?>
            {
                ["Name"] = "Fire Station 29",
                ["Attr_TravelTime"] = 5
            }))
    ]);

var closestFacilityParameters = new ClosestFacilityParameters(Facilities: facilities);
```
