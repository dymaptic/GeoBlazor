## Field index on a knowledge graph field

<!-- key: dymaptic.GeoBlazor.Model.FieldIndex#class:FieldIndex#1 hash: 3fecfa0d3cdd1888 -->

```csharp
// ArcGIS: a JSON fieldIndexes entry. GeoBlazor: the same index as a FieldIndex record, which
// EntityType and RelationshipType take in their FieldIndexes collection.
var index = new FieldIndex
{
    Name = "esri__name_idx",
    FieldNames = ["name"],
    Unique = true,
    Ascending = true,
    Description = "index on name field"
};
```
