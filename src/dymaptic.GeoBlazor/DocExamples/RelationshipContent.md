## Relationship content in a popup template

<!-- key: dymaptic.GeoBlazor.Components.RelationshipContent#class:RelationshipContent#1 hash: 0ebfa77d18587af8 -->

```csharp
// ArcGIS autocasts the order-by objects; GeoBlazor takes the same fields on the same record.
var relationshipContent = new RelationshipContent(
    relationshipId: 3,
    title: "Cities in {COUNTY_NAME}",
    description: "All the cities that reside in {COUNTY_NAME}.",
    displayCount: 3,
    orderByFields: [new RelatedRecordsInfoFieldOrder(field: "CITY", order: OrderBy.Asc)]);
```

## Relationship content added to a layer's popup

<!-- key: dymaptic.GeoBlazor.Components.RelationshipContent#class:RelationshipContent#2 hash: d34ab6e77abeaa40 -->

```csharp
// The template's content list takes the relationship content like any other content entry.
var popupTemplate = new PopupTemplate(
    content: new PopupTemplateContent(
        popupTemplateContentContentCollection:
        [
            new RelationshipContent(
                relationshipId: 1,
                title: "Hydrant Maintenance Inspections",
                description: "Hydrant maintenance inspections for {expression/asset}",
                displayCount: 5,
                orderByFields: [new RelatedRecordsInfoFieldOrder(field: "INSTALLDATE", order: OrderBy.Desc)])
        ]));

await featureLayer.SetPopupTemplate(popupTemplate);
```
