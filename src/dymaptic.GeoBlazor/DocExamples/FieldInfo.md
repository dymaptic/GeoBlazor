## Field info with a number format

<!-- key: dymaptic.GeoBlazor.Model.FieldInfo#class:FieldInfo#1 hash: 9d967cc89da4ea9d -->

```csharp
// ArcGIS: format autocasts to FieldInfo.Format. GeoBlazor: Format is a FieldInfoFormat record.
var fieldInfo = new FieldInfo
{
    FieldName = "PROMINENCE_ft",
    Label = "Prominence (feet)",
    Format = new FieldInfoFormat
    {
        Places = 0,
        DigitSeparator = true
    }
};
```
