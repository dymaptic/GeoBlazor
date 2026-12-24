## Maximum visible sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogDynamicGroupLayer#property:MaximumVisibleSublayers#1 hash: 1f95ad168bf182c2 -->

```csharp
await catalogLayer.Load();

// The group layer the catalog builds from the footprints it finds.
CatalogDynamicGroupLayer? dynamicGroupLayer = catalogLayer.DynamicGroupLayer;

if (dynamicGroupLayer is not null)
{
    // Raises the cap on how many sublayers of the group draw at once.
    dynamicGroupLayer.MaximumVisibleSublayers = 20;
}
```
