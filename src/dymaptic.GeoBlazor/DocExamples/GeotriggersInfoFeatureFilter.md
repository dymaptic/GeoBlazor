## Fence feature filter

<!-- key: dymaptic.GeoBlazor.Model.GeotriggersInfoFeatureFilter#class:GeotriggersInfoFeatureFilter#1 hash: 7f2a780d810cf719 -->

```csharp
// ArcGIS: new FeatureFilter({ where, geometry }). GeoBlazor names the record
// GeotriggersInfoFeatureFilter, and a fence geotrigger takes it through FeatureFenceParameters.
GeotriggersInfoFeatureFilter filter = new()
{
    Where = "facility = 6",
    Geometry = new Point(
        x: 13871520.850500003,
        y: 3910293.086000003,
        spatialReference: new SpatialReference(wkid: 102100, latestWkid: 3857))
};

FeatureFenceParameters fenceParameters = new() { Filter = filter };
```
