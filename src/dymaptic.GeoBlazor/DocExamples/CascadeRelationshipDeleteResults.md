## Cascade relationship delete result

<!-- key: dymaptic.GeoBlazor.Components.CascadeRelationshipDeleteResults#class:CascadeRelationshipDeleteResults#1 hash: c6d4f985e4cb2be0 -->

```csharp
// ArcGIS writes the result as a nested plain object. GeoBlazor types each level, so the
// relationship's id arrives as NamedObjectEditResultsId.
var result = new CascadeRelationshipDeleteResults
{
    TypeName = "supplies",
    CascadeRelationshipDeletes =
    [
        new NamedObjectCascadeRelationshipDeleteResults
        {
            NamedObjectEditResultsId = "{FB74F4DD-CBD7-4C94-BA89-0C044ECCC273}",
            OriginId = "{AN4E4G85-41F1-49A4-8412-CACCC9906E88}",
            DestinationId = "{2WS8F4SA-41F1-S1E8-8412-F2G5S4D8GE1S}"
        }
    ]
};
```
