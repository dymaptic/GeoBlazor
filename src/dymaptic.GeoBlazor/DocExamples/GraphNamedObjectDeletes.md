## Delete entities by type name and id

<!-- key: dymaptic.GeoBlazor.Components.GraphNamedObjectDeletes#class:GraphNamedObjectDeletes#1 hash: 460bb1a910ecb961 -->

```csharp
// ArcGIS: GraphApplyEdits.entityDeletes = [{ typeName: "Supplier", ids: [...] }].
// GeoBlazor builds the same object from a typed record.
var deletes = new GraphApplyEdits(
    EntityDeletes:
    [
        new GraphNamedObjectDeletes(
            ids: ["{AMGIE541G-41F1-49A4-8412-CACCC9906E88}", "{HNWIGHE15-WH52-2GE6-1A5W-A1F8W4FS3A1S5}"],
            typeName: "Supplier")
    ]);
```
