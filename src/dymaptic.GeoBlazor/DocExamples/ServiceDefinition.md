## The capabilities a knowledge graph service reports

<!-- key: dymaptic.GeoBlazor.Model.ServiceDefinition#property:ServiceCapabilities#1 hash: 8930b78051924844 -->

```csharp
// ArcGIS: reads serviceCapabilities out of the service description JSON. GeoBlazor exposes the same description
// on the knowledge graph, so the capability objects are read as typed records.
KnowledgeGraph? knowledgeGraph = await knowledgeGraphLayer.GetKnowledgeGraph();
ServiceDefinitionServiceCapabilities? capabilities = knowledgeGraph?.ServiceDefinition?.ServiceCapabilities;

bool? supportsZValues = capabilities?.GeometryCapabilities?.SupportsZValues;
bool? supportsRelationshipIndex = capabilities?.IndexCapabilities?.SupportsRelationshipIndex;
```

## The service description of a knowledge graph

<!-- key: dymaptic.GeoBlazor.Model.ServiceDefinition#class:ServiceDefinition#1 hash: 8d49c0f7270424e3 -->

```csharp
// ArcGIS: prints the whole service description JSON. GeoBlazor exposes the same description as typed records,
// so the counts and capabilities are read as values instead of parsed out of JSON.
KnowledgeGraph? knowledgeGraph = await knowledgeGraphLayer.GetKnowledgeGraph();
ServiceDefinition? definition = knowledgeGraph?.ServiceDefinition;

if (definition is not null)
{
    Console.WriteLine($"{definition.Description} (ArcGIS {definition.CurrentVersion})");
    Console.WriteLine($"Query formats: {string.Join(", ", definition.SupportedQueryFormats ?? [])}");
    Console.WriteLine($"Max record count: {definition.MaxRecordCount}");
    Console.WriteLine($"Search supported: {definition.SupportsSearch}");
}
```
