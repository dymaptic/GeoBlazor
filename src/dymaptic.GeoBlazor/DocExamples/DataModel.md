## Identify info for a knowledge graph's data model

<!-- key: dymaptic.GeoBlazor.Model.DataModel#property:IdentifierInfo#1 hash: 1f625ddda1519180 -->

```csharp
// ArcGIS: reads identifierInfo out of the JSON payload the service returns. GeoBlazor surfaces the same data
// model on the layer, so the identifier info is read from it rather than written by hand.
KnowledgeGraphLayer knowledgeGraphLayer = new(url: "https://services.arcgis.com/example/KnowledgeGraphServer");
KnowledgeGraph? knowledgeGraph = await knowledgeGraphLayer.GetKnowledgeGraph();

DataModel? dataModel = knowledgeGraph?.DataModel;
DataModelIdentifierInfo? identifierInfo = dataModel?.IdentifierInfo;
```

## The types a data model declares

<!-- key: dymaptic.GeoBlazor.Model.DataModel#class:DataModel#1 hash: 257bd20dc22a4ce5 -->

```csharp
// ArcGIS: prints the whole dataModel JSON object. GeoBlazor exposes the same shape as typed collections, so the
// entity and relationship types are read as objects instead of parsed out of JSON.
KnowledgeGraphLayer knowledgeGraphLayer = new(url: "https://services.arcgis.com/example/KnowledgeGraphServer");
KnowledgeGraph? knowledgeGraph = await knowledgeGraphLayer.GetKnowledgeGraph();
DataModel? dataModel = knowledgeGraph?.DataModel;

foreach (EntityType entityType in dataModel?.EntityTypes ?? [])
{
    Console.WriteLine($"{entityType.Name} ({entityType.Alias}): {entityType.Properties?.Count ?? 0} properties");
}

foreach (RelationshipType relationshipType in dataModel?.RelationshipTypes ?? [])
{
    Console.WriteLine($"{relationshipType.Name} ({relationshipType.Alias})");
}
```
