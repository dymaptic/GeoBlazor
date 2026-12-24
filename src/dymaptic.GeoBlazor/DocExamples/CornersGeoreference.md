## Georeference an image by its four corners

<!-- key: dymaptic.GeoBlazor.Model.CornersGeoreference#class:CornersGeoreference#1 hash: eab25d5bdf518ad9 -->

```razor
@* ArcGIS: a CornersGeoreference with four map points, handed to an ImageElement inside a MediaLayer.
   GeoBlazor: MediaLayer.Source takes the ImageElement directly. *@
<MapView Longitude="-121.866" Latitude="45.37" Zoom="9">
    <Map>
        <MediaLayer Source="@_source" Title="Image element with a corners georeference" />
    </Map>
</MapView>

@code {
    private static readonly ImageElement _source = new(
        georeference: new CornersGeoreference(
            BottomLeft: new Point(x: -122.363, y: 45.061, spatialReference: new SpatialReference(4326)),
            BottomRight: new Point(x: -121.369, y: 45.061, spatialReference: new SpatialReference(4326)),
            TopLeft: new Point(x: -122.363, y: 45.678, spatialReference: new SpatialReference(4326)),
            TopRight: new Point(x: -121.369, y: 45.678, spatialReference: new SpatialReference(4326))),
        image: new ImageElementImage(imageElementImageString:
            "https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/neworleans1891.png"));
}
```
