## Line callout on a 3D point symbol

<!-- key: dymaptic.GeoBlazor.Components.LineCallout3D#class:LineCallout3D#1 hash: 7038e017a3b15b0e -->

```csharp
// ArcGIS autocasts the whole symbol tree; GeoBlazor builds the same nesting by hand.
var symbol = new PointSymbol3D(
    symbolLayers:
    [
        new IconSymbol3DLayer(
            resource: new IconSymbol3DLayerResource(href: "CityHall.svg"),
            size: new Dimension(20))
    ],
    verticalOffset: new Symbol3DVerticalOffset(screenLength: 40, maxWorldLength: 100, minWorldLength: 20),
    callout: new LineCallout3D(
        size: new Dimension(1.5),
        color: new MapColor("white"),
        border: new LineCallout3DBorder(color: new MapColor("black"))));
```
