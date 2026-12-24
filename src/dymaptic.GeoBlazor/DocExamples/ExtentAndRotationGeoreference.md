## Georeference an image by extent and rotation

<!-- key: dymaptic.GeoBlazor.Model.ExtentAndRotationGeoreference#class:ExtentAndRotationGeoreference#1 hash: 706e2eb36f217631 -->

```razor
@* ArcGIS: an ExtentAndRotationGeoreference handed to an ImageElement inside a MediaLayer.
   GeoBlazor: MediaLayer.Source takes the ImageElement directly. *@
<MapView Longitude="-90.078" Latitude="29.951" Zoom="12">
    <Map>
        <MediaLayer Source="@_source" Title="New Orleans, 1891" />
    </Map>
</MapView>

@code {
    private static readonly ImageElement _source = new(
        georeference: new ExtentAndRotationGeoreference(
            Extent: new Extent(
                xmax: -10006982.870152846,
                xmin: -10047456.27662979,
                ymax: 3514468.91365495,
                ymin: 3486722.2723874687,
                spatialReference: new SpatialReference(102100))),
        image: new ImageElementImage(imageElementImageString:
            "https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/neworleans1891.png"));
}
```
