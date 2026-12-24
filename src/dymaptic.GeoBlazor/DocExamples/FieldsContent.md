## Fields content for a popup

<!-- key: dymaptic.GeoBlazor.Components.FieldsContent#class:FieldsContent#1 hash: 1a744c8ce9a6332e -->

```csharp
// ArcGIS passes fieldInfos to the constructor. GeoBlazor takes the same list, built from FieldInfo.
var fieldsContent = new FieldsContent(
    fieldInfos:
    [
        new FieldInfo(
            FieldName: "relationships/0/Point_Count_COMMON",
            Label: "Sum of species tree count",
            Visible: true,
            Format: new FieldInfoFormat(places: 0, digitSeparator: true),
            StatisticType: StatisticType.Sum),
        new FieldInfo(
            FieldName: "BLOCKCE10",
            Label: "Block",
            Visible: true)
    ]);
```
