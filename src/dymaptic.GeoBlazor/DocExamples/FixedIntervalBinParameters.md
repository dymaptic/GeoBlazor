## Bin a field into fixed intervals

<!-- key: dymaptic.GeoBlazor.Model.FixedIntervalBinParameters#class:FixedIntervalBinParameters#1 hash: aac94de790d769de -->

```csharp
// ArcGIS: new AttributeBinsQuery({ binParameters: new FixedIntervalBinParameters({ ... }) }).
// GeoBlazor: start and end are NumberOrDate values, so a numeric boundary is wrapped explicitly.
var binParameters = new FixedIntervalBinParameters
{
    Field = "temp", // the field to bin, holding the temperature data
    Interval = 5, // the interval size for each bin, in this case 5 degrees Celsius
    Start = new NumberOrDate(0), // the lower boundary of the first bin
    End = new NumberOrDate(30) // the upper boundary of the last bin
};

var binQuery = new AttributeBinsQuery { BinParameters = binParameters };

var layer = new FeatureLayer(
    "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/USA_County_Crops_2007/FeatureServer/0");

AttributeBinsFeatureSet? bins = await layer.QueryAttributeBins(binQuery);
```
