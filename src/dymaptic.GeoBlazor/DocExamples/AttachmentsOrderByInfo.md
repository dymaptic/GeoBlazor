## Sort attachments in a popup

<!-- key: dymaptic.GeoBlazor.Model.AttachmentsOrderByInfo#class:AttachmentsOrderByInfo#1 hash: 9227a25949cee417 -->

```csharp
var orderByInfo = new AttachmentsOrderByInfo
{
    Field = "ATT_NAME",
    Order = SortOrder.Descending
};

// ArcGIS: new AttachmentsOrderByInfo({ field, order }). GeoBlazor: the record goes into the
// Attachments content's orderByFields list.
var content = new AttachmentsContent(orderByFields: [orderByInfo]);
```
