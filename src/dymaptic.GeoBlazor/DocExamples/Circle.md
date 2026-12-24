## Circle graphic with an outline only

<!-- key: dymaptic.GeoBlazor.Components.Circle#class:Circle#1 hash: 1e2573685d82d73b -->

```csharp
var layer = new GraphicsLayer();

// ArcGIS autocasts center to a Point and radiusUnit to a string. GeoBlazor types both.
var circle = new Circle(
    center: new Point(longitude: -113, latitude: 36),
    radius: 100,
    radiusUnit: SegmentLengthUnit.Kilometers,
    geodesic: true,
    numberOfPoints: 100);

// ArcGIS: view.graphics.add(…). The fill style "none" leaves only the red outline visible.
await layer.Add(new Graphic(
    circle,
    new SimpleFillSymbol(
        style: SimpleFillSymbolStyle.None,
        outline: new Outline(color: new MapColor("red"), width: 3))));
```
