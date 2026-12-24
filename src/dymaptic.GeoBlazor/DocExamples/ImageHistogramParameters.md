## Pixel size

<!-- key: dymaptic.GeoBlazor.Model.ImageHistogramParameters#property:PixelSize#1 hash: 2e7566f5657f3cd2 -->

```razor
<MapView @ref="_view" Longitude="-79.4" Latitude="43.7" Zoom="10">
    <Map>
        <ImageryLayer @ref="_layer"
                      Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Toronto/ImageServer" />
    </Map>
</MapView>

@code {
    private MapView? _view;
    private ImageryLayer? _layer;

    private async Task ComputeHistogramsAsync()
    {
        // ArcGIS: pixelSize = { x: view.resolution, y: view.resolution, spatialReference: view.spatialReference }.
        // GeoBlazor: PixelSize is a Point, and ComputeHistograms takes the values as named arguments.
        double? resolution = await _view!.GetResolution();

        HistogramsResult? histograms = await _layer!.ComputeHistograms(
            geometry: _view.Extent,
            pixelSize: new Point(x: resolution, y: resolution));
    }
}
```
