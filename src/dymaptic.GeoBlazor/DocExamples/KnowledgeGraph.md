## Fetch a knowledge graph

<!-- key: dymaptic.GeoBlazor.Model.KnowledgeGraph#class:KnowledgeGraph#1 hash: 23d32a7c08087085 -->

```csharp
// ArcGIS: fetchKnowledgeGraph(url).then(kg => …).
// GeoBlazor: a KnowledgeGraphLayer loads that service, and GetKnowledgeGraph returns the graph metadata.
var layer = new KnowledgeGraphLayer(
    url: "https://myserver.domain.com/server/rest/admin/services/myService/KnowledgeGraphServer");

await layer.Load();

KnowledgeGraph? knowledgeGraph = await layer.GetKnowledgeGraph();

// The data model, the service definition, and the service url the graph came from.
Console.WriteLine($"{knowledgeGraph?.Url}: {knowledgeGraph?.DataModel?.EntityTypes?.Count ?? 0} entity types");
```
