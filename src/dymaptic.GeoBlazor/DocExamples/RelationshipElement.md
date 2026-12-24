## Relationship element in a form template

<!-- key: dymaptic.GeoBlazor.Components.RelationshipElement#class:RelationshipElement#1 hash: 45a88f85c069463b -->

```csharp
// ArcGIS autocasts the order-by object; GeoBlazor takes the same fields on the same record.
var relationshipElement = new RelationshipElement(
    description: "Past and present building owners",
    displayCount: 5,
    label: "Building owners",
    orderByFields: [new RelatedRecordsInfoFieldOrder(field: "owner_name", order: OrderBy.Desc)],
    relationshipId: 0);
```
