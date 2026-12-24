## Add a graphic to the link chart

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Graphics#1 hash: a0a17d09982a4dcb -->

```csharp
// ArcGIS: view.graphics.add(pointGraphic). GeoBlazor has the awaited AddToGraphics.
await linkChart.AddToGraphics(pointGraphic);
```

## Remove a graphic from the link chart

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Graphics#2 hash: 05e6bc437a0bd1d1 -->

```csharp
await linkChart.RemoveFromGraphics(pointGraphic);
```

## Rotate the chart 90 degrees

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Rotation#1 hash: 90b92428f76704e9 -->

```csharp
// Due north points to the right side of the view.
linkChart.Rotation = 90;
```

## Rotate the chart 180 degrees

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Rotation#2 hash: 07cdafba21886f1a -->

```csharp
// Due north points to the bottom of the view.
linkChart.Rotation = 180;
```

## Rotate the chart 270 degrees

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Rotation#3 hash: e288e039cc7c9bdb -->

```csharp
// Due north points to the left side of the view.
linkChart.Rotation = 270;
```

## Reset the rotation

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Rotation#4 hash: 868a41eb4ccbb6f6 -->

```csharp
// Zero points due north to the top of the view, which is the default.
linkChart.Rotation = 0;
```

## Disable rotation

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Rotation#5 hash: 6908b12d226083f2 -->

```csharp
// ArcGIS: view.constraints = { rotationEnabled: false }.
linkChart.Constraints = new MapViewConstraints { RotationEnabled = false };
```

## Change the spatial reference

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:SpatialReference#1 hash: 8cb77fd135617f33 -->

```csharp
// ArcGIS loads projectOperator before assigning the spatial reference. GeoBlazor projects the view's
// content for you when the reference changes.
await linkChart.SetSpatialReference(new SpatialReference(54035)); // Equal Earth
```

## Match the spatial reference to the basemap

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:SpatialReference#2 hash: 8667319dbf140a67 -->

```csharp
// ArcGIS compares the view's spatial reference with the basemap's, projects if they differ, and then
// swaps the basemap. GeoBlazor takes the new reference the same way.
SpatialReference? spatialReference = basemap.SpatialReference;

if (spatialReference is not null && !Equals(linkChart.SpatialReference, spatialReference))
{
    await linkChart.SetSpatialReference(spatialReference);
}
```

## Constrain movement and zoom

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Constraints#1 hash: a4ec32a0f59d43cc -->

```csharp
// The geometry limits lateral movement, and the scale bounds limit zooming.
linkChart.Constraints = new MapViewConstraints(
    geometry: new Extent(xmin: -74.020, ymin: 40.700, xmax: -73.971, ymax: 40.73,
        spatialReference: SpatialReference.Wgs84),
    minScale: 500000,
    maxScale: 0,
    rotationEnabled: false);
```

## Scale 1:1 with generated LODs

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:Constraints#2 hash: b4f3cf0acc9ff7d5 -->

```csharp
// ArcGIS builds 32 LODs with TileInfo.create({ spatialReference, numLODs: 32 }). GeoBlazor has no
// TileInfo.Create wrapper, so the LODs are declared directly on the constraints.
var spatialReference = new SpatialReference(2154);
var center = new Point(x: 0, y: 0, spatialReference: spatialReference);

linkChart.SpatialReference = spatialReference;
linkChart.Center = center;
linkChart.Scale = 1;
linkChart.Constraints = new MapViewConstraints
{
    SnapToZoom = false,
    Lods =
    [
        new LOD(level: 0, resolution: 156543.03392800014, scale: 591657527.591555),
        new LOD(level: 1, resolution: 78271.51696399994, scale: 295828763.795777)
        // … one LOD per level up to 31.
    ]
};
```

## Wait until the view is ready

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#parameter:ViewOnReady.Callback#1 hash: c426be3e62570f21 -->

```csharp
// ArcGIS: await viewElement.viewOnReady(). GeoBlazor exposes the same wait on the component.
await linkChart.ViewOnReady();

// The view is now ready to be used.
```

## Time zone

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LinkChartWidget#property:TimeZone#1 hash: edd3b5fb325cff36 -->

```razor
@* Dates and times render in the given time zone. *@
<LinkChartWidget TimeZone="Pacific/Auckland" />
```
