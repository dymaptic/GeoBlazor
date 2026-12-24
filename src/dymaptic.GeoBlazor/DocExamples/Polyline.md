## Curve paths

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Polyline#property:CurvePaths#1 hash: 659049ba2c6d177a -->

```csharp
// ArcGIS builds curve paths from coordinate arrays and { c: [...] } arc objects. GeoBlazor takes ICurve instances.
Polyline curvedLine = new(
    curvePaths:
    [
        new MapPath(
            new MapPoint(-13950813.6947, 4028697.5532),
            new MapPoint(-13878602.7757, 4026346.5),
            new MapPoint(-13854084.6497, 4009553.2631),
            new MapPoint(-13841976.9737328, 4053525.320625),
            new MapPoint(-13851733.5965, 4069673.0515),
            new MapPoint(-13791446.6027123, 4037209.59502735))
    ],
    spatialReference: new SpatialReference(wkid: 102100));
```

## Paths with m values

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Polyline#property:Paths#1 hash: 0914fab9ea1c1518 -->

```csharp
// Each vertex is x, y, m. The second path carries no m values.
var line = new Polyline(
    paths:
    [
        new MapPath(
            new MapPoint(-97.06138, 32.837, 5),
            new MapPoint(-97.06133, 32.836, 6),
            new MapPoint(-97.06124, 32.834, 7)),
        new MapPath(
            new MapPoint(-97.06326, 32.759),
            new MapPoint(-97.06298, 32.755))
    ],
    spatialReference: new SpatialReference(wkid: 4326),
    hasM: true,
    hasZ: false);
```
