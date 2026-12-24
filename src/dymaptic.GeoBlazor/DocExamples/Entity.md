## Create an entity for an edit

<!-- key: dymaptic.GeoBlazor.Model.Entity#class:Entity#1 hash: d3095ace2f201197 -->

```csharp
// ArcGIS: new Entity({ typeName, properties }) with mixed value types.
// GeoBlazor carries the properties as strings, so each value is written in its text form.
var newEntity = new Entity(
    Properties: new Dictionary<string, string>
    {
        ["Name"] = "Supplier 5",
        ["EmployeeCount"] = "681"
    },
    GraphNamedObjectId: null,
    TypeName: "Supplier");

// The entity joins a knowledge graph edit as one of GraphApplyEdits.EntityAdds.
var edits = new GraphApplyEdits { EntityAdds = [newEntity] };
```
