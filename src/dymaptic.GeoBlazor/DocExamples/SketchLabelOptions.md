## Portal units on a new portal item

<!-- key: dymaptic.GeoBlazor.Options.SketchLabelOptions#class:SketchLabelOptions#1 hash: 9af189ad94807632 -->

```csharp
// ArcGIS gives the view's new PortalItem a portal whose units are English or metric.
var portalItem = new PortalItem
{
    Portal = new Portal { Units = PortalUnit.English } // or PortalUnit.Metric
};
```

## Portal units on the existing portal item

<!-- key: dymaptic.GeoBlazor.Options.SketchLabelOptions#class:SketchLabelOptions#2 hash: 3fad34d7fd1a9848 -->

```csharp
// Set the units on the portal item the map already carries.
PortalItem? portalItem = view.Map?.PortalItem;

if (portalItem?.Portal is not null)
{
    portalItem.Portal.Units = PortalUnit.English; // or PortalUnit.Metric
}
```

## Portal units on a portal

<!-- key: dymaptic.GeoBlazor.Options.SketchLabelOptions#class:SketchLabelOptions#3 hash: d3f8d88ed88a8de6 -->

```csharp
// ArcGIS reads Portal.getDefault(). GeoBlazor reads the portal off the portal item.
Portal portal = portalItem.Portal;
portal.Units = PortalUnit.English; // or PortalUnit.Metric
```
