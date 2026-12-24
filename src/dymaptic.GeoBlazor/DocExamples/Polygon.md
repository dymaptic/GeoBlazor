## Polygon from the view extent

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Polygon#parameter:FromExtent.Extent#1 hash: ce93f4171f7f4220 -->

```csharp
// ArcGIS: Polygon.fromExtent(view.extent). GeoBlazor: the GeometryEngine logic component.
Extent? viewExtent = await view.GetExtent();
Polygon area = await GeometryEngine.PolygonFromExtent(viewExtent!);

// GeoBlazor adds graphics through a GraphicsLayer's Graphics parameter rather than view.graphics.add.
var graphic = new Graphic(area);
```

## Curve rings

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Polygon#property:CurveRings#1 hash: 264f7df73504ffb5 -->

```csharp
// ArcGIS builds curve rings from coordinate arrays and { c: [...] } arc objects. GeoBlazor takes ICurve instances.
Polygon curvedPolygon = new(
    curveRings:
    [
        new MapPath(
            new MapPoint(-14008897.772168774, 4219321.966491825),
            new MapPoint(-13922799.120303603, 4218343.568797498),
            new MapPoint(-13923532.913909001, 4170157.6736310786),
            new MapPoint(-14010365.378040956, 4170402.2683893144),
            new MapPoint(-14008897.772168774, 4219321.966491825))
    ],
    spatialReference: new SpatialReference(wkid: 102100));
```

## Rings with z and m values

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Polygon#property:Rings#1 hash: dbf4746a11bacd6f -->

```csharp
// Each vertex is x, y, z, m. The second ring carries no m values.
var polygon = new Polygon(
    rings:
    [
        new MapPath(
            new MapPoint(-97.06138, 32.837, 35.1, 4.8),
            new MapPoint(-97.06133, 32.836, 35.2, 4.1),
            new MapPoint(-97.06124, 32.834, 35.3, 4.2),
            new MapPoint(-97.06138, 32.837, 35.1, 4.8)),
        new MapPath(
            new MapPoint(-97.06326, 32.759, 35.4),
            new MapPoint(-97.06298, 32.755, 35.5),
            new MapPoint(-97.06153, 32.749, 35.6),
            new MapPoint(-97.06326, 32.759, 35.4))
    ],
    spatialReference: new SpatialReference(wkid: 4326),
    hasM: true,
    hasZ: true);
```
