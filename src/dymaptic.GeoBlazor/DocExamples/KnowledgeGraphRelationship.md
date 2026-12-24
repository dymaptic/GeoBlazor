## Create a relationship

<!-- key: dymaptic.GeoBlazor.Model.KnowledgeGraphRelationship#class:KnowledgeGraphRelationship#1 hash: 9ed173075e111349 -->

```csharp
// ArcGIS: new Relationship({ typeName, properties, destinationId, originId }).
// GeoBlazor: the same five values on the KnowledgeGraphRelationship constructor. Properties are
// keyed by name and held as strings; GraphNamedObjectId is the record id, which the service assigns
// when the relationship is new.
var relationship = new KnowledgeGraphRelationship(
    Properties: new Dictionary<string, string> { ["quantity"] = "5000" },
    GraphNamedObjectId: null,
    TypeName: "buys_part",
    DestinationId: "{HNEIS053-AW6F-G9W4-8412-MROEJHM25694}",
    OriginId: "{D1HRH4D3-1RE5-JTRH-1D5F-21TH8HRDHTRS}");
```
