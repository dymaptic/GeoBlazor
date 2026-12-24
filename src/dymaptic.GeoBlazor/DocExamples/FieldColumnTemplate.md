## Sort a feature table column

<!-- key: dymaptic.GeoBlazor.Components.FieldColumnTemplate#class:FieldColumnTemplate#1 hash: f7da9c2d59d2b10e -->

```csharp
// ArcGIS: initialSortPriority only applies once a direction is set. GeoBlazor takes both in the constructor.
var template = new FieldColumnTemplate(
    fieldName: "full_name",
    label: "Full name",
    direction: SortDirection.Asc,
    initialSortPriority: 0);
```
