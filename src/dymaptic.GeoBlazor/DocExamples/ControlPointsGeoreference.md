## Control points

<!-- key: dymaptic.GeoBlazor.Model.ControlPointsGeoreference#property:ControlPoints#1 hash: 6427e3335688a6de -->

```csharp
// ArcGIS: an array of { sourcePoint, mapPoint } objects. GeoBlazor: the same pairs as ControlPoint records,
// where the source point is a pixel in the image and the map point is its place on the map.
SpatialReference nad27 = new(4267);

ControlPointsGeoreference georeference = new(
    Height: 2500,
    Width: 1991,
    ControlPoints:
    [
        new ControlPoint(new Point(x: -107.875, y: 37.875, spatialReference: nad27),
            new SourcePoint(80, 1732)),
        new ControlPoint(new Point(x: -107.75, y: 38, spatialReference: nad27),
            new SourcePoint(1353, 99))
    ]);
```

## Convert a map point to an image pixel

<!-- key: dymaptic.GeoBlazor.Model.ControlPointsGeoreference#parameter:ToSource.Point#1 hash: 2c48049080381581 -->

```csharp
// ArcGIS: georeference.toSource(point). GeoBlazor: the same method, returning the pixel as a ScreenPoint.
SpatialReference nad27 = new(4267);

ScreenPoint? sourcePoint = await georeference.ToSource(
    new Point(x: -107.875, y: 37.875, spatialReference: nad27));
```

## Georeferenced image on a media layer

<!-- key: dymaptic.GeoBlazor.Model.ControlPointsGeoreference#class:ControlPointsGeoreference#1 hash: b9f5e9a8d21a31cf -->

```razor
@* ArcGIS: a ControlPointsGeoreference handed to an ImageElement inside a MediaLayer.
   GeoBlazor: MediaLayer.Source takes the ImageElement directly. *@
<MapView Longitude="-107.8125" Latitude="37.9375" Zoom="12">
    <Map>
        <MediaLayer Source="@_source"
                    SpatialReference="@_nad27"
                    Title="Geologic Map of the Telluride Quadrangle, Southwestern Colorado"
                    Copyright="Wilbur S Burbank and Robert G. Luedke, 1966"
                    Opacity="0.5" />
    </Map>
</MapView>

@code {
    private static readonly SpatialReference _nad27 = new(4267);

    private static readonly ImageElement _source = new(
        georeference: new ControlPointsGeoreference(
            Height: 2500,
            Width: 1991,
            ControlPoints:
            [
                new ControlPoint(new Point(x: -107.875, y: 37.875, spatialReference: _nad27),
                    new SourcePoint(80, 1732)),
                new ControlPoint(new Point(x: -107.875, y: 38, spatialReference: _nad27),
                    new SourcePoint(75, 102)),
                new ControlPoint(new Point(x: -107.75, y: 38, spatialReference: _nad27),
                    new SourcePoint(1353, 99)),
                new ControlPoint(new Point(x: -107.75, y: 37.875, spatialReference: _nad27),
                    new SourcePoint(1361, 1721))
            ]),
        image: new ImageElementImage(imageElementImageString:
            "https://jsapi.maps.arcgis.com/sharing/rest/content/items/1a3df04e7d734535a3a6a09dfec5a6b2/data"));
}
```
