## Suggested templates from the renderer

<!-- key: dymaptic.GeoBlazor.Components.Logic.PopupTemplateGenerator#parameter:GetTemplates.parameters#1 hash: fa9b700d85004bec -->

```csharp
// ArcGIS: popupTemplateCreator.getTemplates({ layer, renderer }) then applies the primary template.
// GeoBlazor's PopupTemplateGenerator is a component resolved from dependency injection and returns the
// same primary and secondary templates.
PopupTemplateResults results =
    await popupTemplateGenerator.GetTemplates(featureLayer, featureLayer.Renderer);

await featureLayer.SetPopupTemplate(results.PrimaryTemplate.Value);
```
