## Build a fence from a feature layer

<!-- key: dymaptic.GeoBlazor.Model.FeatureFenceParameters#class:FeatureFenceParameters#1 hash: bed95da2ef72b8e1 -->

```csharp
// ArcGIS: new FeatureFenceParameters({ fenceSource, filter, bufferDistance }), autocasting the source and
// the filter. GeoBlazor spells the same two out as FeatureLayerSource and GeotriggersInfoFeatureFilter.
FeatureFenceParameters fenceParameters = new()
{
    FenceSource = new FeatureLayerSource
    {
        FeatureLayerUrl = "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Recreation/MapServer/0"
    },
    Filter = new GeotriggersInfoFeatureFilter
    {
        Where = "facility = 6",
        Geometry = new Point(
            x: 13871520.850500003,
            y: 3910293.086000003,
            spatialReference: new SpatialReference(102100))
    },
    BufferDistance = 50 // meters
};

// The fence geotrigger notifies when a tracked device enters or leaves a 50 m buffer around each facility.
FenceGeotrigger geotrigger = new(fenceParameters: fenceParameters);
```
