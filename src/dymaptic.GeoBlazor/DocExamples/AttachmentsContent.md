## Attachments content in a popup template

<!-- key: dymaptic.GeoBlazor.Components.AttachmentsContent#class:AttachmentsContent#1 hash: b90b2527b592fc32 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/BeverlyHillsTrees/FeatureServer/0">
    <PopupTemplate Title="@("Beverly Hills trees by block")" OutFields="@(new[] { "*" })">
        @* ArcGIS sets content: [attachmentsElement]. GeoBlazor renders the element as a child. *@
        <AttachmentsContent DisplayType="AttachmentsContentDisplayType.List"
                            OrderByFields="@(new[] { new AttachmentsOrderByInfo { Field = "ATT_NAME", Order = SortOrder.Descending } })" />
    </PopupTemplate>
</FeatureLayer>
```

## Sort attachments by field

<!-- key: dymaptic.GeoBlazor.Components.AttachmentsContent#property:OrderByFields#1 hash: 880ae2f837bc552d -->

```csharp
// Sorts the attachments by the ATT_NAME attribute in descending order.
var attachmentsContent = new AttachmentsContent
{
    DisplayType = AttachmentsContentDisplayType.List,
    OrderByFields = [new AttachmentsOrderByInfo { Field = "ATT_NAME", Order = SortOrder.Descending }]
};
```
