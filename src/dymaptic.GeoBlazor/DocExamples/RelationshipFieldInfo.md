## Describe two fields for a relationship renderer

<!-- key: dymaptic.GeoBlazor.Model.RelationshipFieldInfo#class:RelationshipFieldInfo#1 hash: 6925224cfc733377 -->

```csharp
// ArcGIS: field1 and field2 feed relationshipRendererCreator.createRenderer(parameters).
// GeoBlazor has the RelationshipFieldInfo and RelationshipRendererParameters records but no smart-mapping
// creator, so the parameters are built here and the renderer has to be built by hand.
RelationshipRendererParameters parameters = new(
    Layer: featureLayer,
    Field1: new RelationshipFieldInfo("POP_Diabetes", NormalizationField: "TOTAL_POP"),
    Field2: new RelationshipFieldInfo("POP_Obesity", NormalizationField: "TOTAL_POP"),
    Focus: Focus.HH,
    DefaultSymbolEnabled: false);
```
