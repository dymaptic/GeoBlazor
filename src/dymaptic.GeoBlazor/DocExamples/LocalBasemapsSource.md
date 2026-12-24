## Basemap gallery from a local list of basemaps

<!-- key: dymaptic.GeoBlazor.Components.LocalBasemapsSource#class:LocalBasemapsSource#1 hash: d4e366f6f6d8293a -->

```csharp
// ArcGIS builds a LocalBasemapsSource from Basemap.fromId("topo-vector") and a portal-item
// basemap. GeoBlazor takes the same list of Basemap records.
var portalItemBasemap = new Basemap(
    portalItem: new PortalItem(portalItemId: "867895a71a1840399476fc717e76bb43"));

var localBasemapsSource = new LocalBasemapsSource(
    basemaps:
    [
        new Basemap(basemapId: "topo-vector"),
        portalItemBasemap
    ]);

await basemapGalleryWidget.SetSource(localBasemapsSource);
```
