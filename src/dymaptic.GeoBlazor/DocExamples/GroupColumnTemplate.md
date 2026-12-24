## Group column template

<!-- key: dymaptic.GeoBlazor.Components.GroupColumnTemplate#class:GroupColumnTemplate#1 hash: 021c157d0b549f06 -->

```csharp
// ArcGIS: new GroupColumnTemplate({ fieldName: "full_name", label: "Full name" }).
var groupColumnTemplate = new GroupColumnTemplate(fieldName: "full_name", label: "Full name");
```

## Table template with a group of columns

<!-- key: dymaptic.GeoBlazor.Components.GroupColumnTemplate#property:ColumnTemplates#1 hash: a3469c3162a6a6c7 -->

```csharp
// ArcGIS autocasts the nested objects to GroupColumnTemplate and FieldColumnTemplate;
// GeoBlazor builds the same tree from typed instances.
var tableTemplate = new TableTemplate(
    columnTemplates:
    [
        new GroupColumnTemplate(
            label: "Inspector information",
            columnTemplates:
            [
                new FieldColumnTemplate(fieldName: "inspector", label: "name"),
                new FieldColumnTemplate(fieldName: "inspemail", label: "Email address"),
                new FieldColumnTemplate(fieldName: "insp_date", label: "Date of inspection")
            ])
    ]);
```
