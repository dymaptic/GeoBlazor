## Auto interval bins for an attribute bins query

<!-- key: dymaptic.GeoBlazor.Model.AutoIntervalBinParameters#class:AutoIntervalBinParameters#1 hash: 6403964e51e02695 -->

```csharp
// ArcGIS: new AutoIntervalBinParameters({ numBins: 24, field: "HOUR", start: 0, end: 24 }).
// GeoBlazor: the same record. Start and End are NumberOrDate, so a numeric boundary is a number, not a string.
AutoIntervalBinParameters binParameters = new()
{
    Field = "HOUR",
    NumBins = 24,
    Start = new NumberOrDate(number: 0),
    End = new NumberOrDate(number: 24)
};

AttributeBinsQuery binQuery = new()
{
    Where = "Unit = 0",
    BinParameters = binParameters
};
```
