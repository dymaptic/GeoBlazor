## Bin dates by month

<!-- key: dymaptic.GeoBlazor.Model.DateBinParameters#class:DateBinParameters#1 hash: 28c2a25539ee40d0 -->

```csharp
// ArcGIS: new AttributeBinsQuery({ binParameters: new DateBinParameters({ … }) }). GeoBlazor builds the
// same two records and runs them through FeatureLayer.QueryAttributeBins.
AttributeBinsQuery binsQuery = new()
{
    BinParameters = new DateBinParameters
    {
        Field = "TSODate",
        Start = new DateTime(2021, 1, 1, 0, 0, 0, DateTimeKind.Utc),
        End = new DateTime(2021, 12, 31, 0, 0, 0, DateTimeKind.Utc),
        Interval = new DateBinTimeInterval(TemporalUnit.Months, 1)
    },
    OutTimeZone = "America/Los_Angeles"
};

AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```
