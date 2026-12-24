## Georeference an image element by an extent and rotation

<!-- key: dymaptic.GeoBlazor.Components.MediaElementBase#property:Georeference#1 hash: 1b2ed999480dbe14 -->

```csharp
// ArcGIS: new ExtentAndRotationGeoreference({ extent }), then the image element takes it.
var geoReference = new ExtentAndRotationGeoreference(
    Extent: new Extent(
        xmax: -10006982.870152846,
        xmin: -10047456.27662979,
        ymax: 3514468.91365495,
        ymin: 3486722.2723874687,
        spatialReference: new SpatialReference(wkid: 102100)));

var imageElement = new ImageElement(
    image: "https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/new-orleans/neworleans1891.png",
    georeference: geoReference);
```

## Georeference an image element by its four corners

<!-- key: dymaptic.GeoBlazor.Components.MediaElementBase#property:Georeference#2 hash: ff52ae7669ca706d -->

```csharp
// A CornersGeoreference takes the four corners of the image's bounding box.
var canvasElement = new ImageElement(
    image: _canvas,
    georeference: new CornersGeoreference(
        BottomRight: new Point(x: -121.369, y: 45.061),
        BottomLeft: new Point(x: -122.363, y: 45.061),
        TopRight: new Point(x: -121.369, y: 45.678),
        TopLeft: new Point(x: -122.363, y: 45.678)));
```

## Georeference an image element by control points

<!-- key: dymaptic.GeoBlazor.Components.MediaElementBase#property:Georeference#3 hash: 0aad791c375d84b9 -->

```csharp
// Each control point pairs a pixel in the source image with a map location, in NAD 1927.
var spatialReference = new SpatialReference(wkid: 4267);

ControlPoint[] controlPoints =
[
    new(MapPoint: new Point(x: -107.875, y: 37.875, spatialReference: spatialReference),
        SourcePoint: new SourcePoint(X: 80, Y: 1732)),
    new(MapPoint: new Point(x: -107.875, y: 38, spatialReference: spatialReference),
        SourcePoint: new SourcePoint(X: 75, Y: 102)),
    new(MapPoint: new Point(x: -107.75, y: 38, spatialReference: spatialReference),
        SourcePoint: new SourcePoint(X: 1353, Y: 99)),
    new(MapPoint: new Point(x: -107.75, y: 37.875, spatialReference: spatialReference),
        SourcePoint: new SourcePoint(X: 1361, Y: 1721))
];

var georeference = new ControlPointsGeoreference(ControlPoints: controlPoints, Width: 1991, Height: 2500);

var imageElement = new ImageElement(
    image: "https://jsapi.maps.arcgis.com/sharing/rest/content/items/1a3df04e7d734535a3a6a09dfec5a6b2/data",
    georeference: georeference);
```
