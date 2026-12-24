## Set spatial reference by WKID

<!-- key: dymaptic.GeoBlazor.Components.SpatialReference#class:SpatialReference#1 hash: 615c587f05c2ae28 -->

```razor
@* Set the spatial reference of a view to Web Mercator using wkid *@
<SceneView>
    <SpatialReference Wkid="3857" />
</SceneView>
```

## Set spatial reference on geometry

<!-- key: dymaptic.GeoBlazor.Components.SpatialReference#class:SpatialReference#2 hash: c69967215bce3d48 -->

```csharp
// Set the spatial reference of a geometry to WGS84.
var point = new Point(
    x: 10.1,
    y: 47.4,
    spatialReference: new SpatialReference(wkid: 4326)
);
```

## Get meters per unit

<!-- key: dymaptic.GeoBlazor.Components.SpatialReference#property:MetersPerUnit#1 hash: afd1ce4c67b22708 -->

```csharp
// ArcGIS: view.resolution * view.spatialReference.metersPerUnit. GeoBlazor exposes metersPerUnit on the
// SpatialReference itself; MapView has no Resolution property, so the view's scale arrives as a number.
SpatialReference spatialReference = SpatialReference.WebMercator;
double? metersPerUnit = await spatialReference.GetMetersPerUnit();

double? pixelInMeter = 3.0 * metersPerUnit;
```

## Meters per unit for distance conversion

<!-- key: dymaptic.GeoBlazor.Components.SpatialReference#property:MetersPerUnit#2 hash: b7ce607bd38126e1 -->

```csharp
// Use metersPerUnit to express a distance measured in meters in the spatial reference's own unit.
const double distanceInMeters = 1000.0;

SpatialReference spatialReference = SpatialReference.Wgs84;
double? metersPerUnit = await spatialReference.GetMetersPerUnit();
double distanceInViewUnit = distanceInMeters / metersPerUnit!.Value;
```

## Meters per unit in scale calculation

<!-- key: dymaptic.GeoBlazor.Components.SpatialReference#property:MetersPerUnit#3 hash: 3715a80c05d80617 -->

```csharp
const double DPI = 96;
const double inchesPerMeter = 39.37;

// Assuming extent is available.
Extent extent = new Extent(
    xmin: -180,
    ymin: -90,
    xmax: 180,
    ymax: 90,
    spatialReference: new SpatialReference(wkid: 4326)
);
// Get the meters per unit for scale calculations.
double? unitValue = await extent.SpatialReference!.GetMetersPerUnit();
```
