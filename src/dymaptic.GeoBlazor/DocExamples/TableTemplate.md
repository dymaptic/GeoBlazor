## Table template with sorted columns

<!-- key: dymaptic.GeoBlazor.Components.TableTemplate#class:TableTemplate#1 hash: 503d2efbd9a7cd5d -->

```csharp
// FieldColumnTemplate replaces the autocast { type: "field" } objects in columnTemplates.
// initialSortPriority orders the columns; direction has to be set for it to apply.
var tableTemplate = new TableTemplate
{
    ColumnTemplates =
    [
        // This field's sort order takes the highest priority.
        new FieldColumnTemplate(fieldName: "NAME", label: "Name",
            direction: SortDirection.Asc, initialSortPriority: 0),
        // Second-highest priority.
        new FieldColumnTemplate(fieldName: "ObjectId",
            direction: SortDirection.Asc, initialSortPriority: 1),
        // Prioritized after Name and ObjectId.
        new FieldColumnTemplate(fieldName: "STATUS", label: "Status",
            direction: SortDirection.Asc, initialSortPriority: 2)
    ]
};
```

## Column templates

<!-- key: dymaptic.GeoBlazor.Components.TableTemplate#property:ColumnTemplates#1 hash: d893a07f37483a42 -->

```csharp
// columnTemplates takes FieldColumnTemplate and GroupColumnTemplate objects, same as ArcGIS.
var tableTemplate = new TableTemplate();

await tableTemplate.AddToColumnTemplates(
    new FieldColumnTemplate(fieldName: "NAME", label: "Name", initialSortPriority: 0),
    new FieldColumnTemplate(fieldName: "STATUS", label: "Status",
        direction: SortDirection.Asc, initialSortPriority: 1));
```
