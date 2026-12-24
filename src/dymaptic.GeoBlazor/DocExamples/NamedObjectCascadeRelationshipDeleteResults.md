## Cascade delete result for a relationship

<!-- key: dymaptic.GeoBlazor.Components.NamedObjectCascadeRelationshipDeleteResults#class:NamedObjectCascadeRelationshipDeleteResults#1 hash: 09db4f61d93b8240 -->

```csharp
// The shape ArcGIS returns when a relationship delete cascades. GeoBlazor models the same
// record, so a delete result can be read field by field.
var result = new NamedObjectCascadeRelationshipDeleteResults(
    namedObjectEditResultsId: "{FB74F4DD-CBD7-4C94-BA89-0C044ECCC273}",
    originId: "{AN4E4G85-41F1-49A4-8412-CACCC9906E88}",
    destinationId: "{2WS8F4SA-41F1-S1E8-8412-F2G5S4D8GE1S}",
    error: new Error(Name: "error", Message: "", Details: new object()));

string? originId = result.OriginId;
string? destinationId = result.DestinationId;
```
