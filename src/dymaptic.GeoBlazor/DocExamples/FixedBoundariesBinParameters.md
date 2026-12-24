## Fixed bin boundaries on a field

<!-- key: dymaptic.GeoBlazor.Model.FixedBoundariesBinParameters#class:FixedBoundariesBinParameters#1 hash: e85ccb7976c0a53f -->

```csharp
// ArcGIS: boundaries are plain numbers. GeoBlazor: each boundary is a NumberOrDate value.
var binParameters = new FixedBoundariesBinParameters
{
    Field = "income2022",
    Boundaries =
    [
        new NumberOrDate(0),
        new NumberOrDate(12500),
        new NumberOrDate(48000),
        new NumberOrDate(85000),
        new NumberOrDate(120000),
        new NumberOrDate(20000)
    ]
};

var binQuery = new AttributeBinsQuery(BinParameters: binParameters);
```
