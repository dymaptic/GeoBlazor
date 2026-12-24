## Connect a slice analysis to the widget

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliceWidget#property:Analysis#2 hash: 8a7d10c85e4cf7bc -->

```csharp
// ArcGIS builds the analysis, adds it to view.analyses and assigns it to the slice component.
// GeoBlazor does the same with the view's Analyses parameter and the widget's Analysis parameter.
var sliceAnalysis = new SliceAnalysis(
    shape: new SlicePlane(
        Position: new Point(x: -13624925.727820931, y: 4550341.695170021, z: 56,
            spatialReference: new SpatialReference(wkid: 102100)),
        Tilt: 270,
        Width: 310,
        Height: 190,
        Heading: 45));

sceneView.Analyses = [sliceAnalysis];
sliceWidget.Analysis = sliceAnalysis;
```

## Shape from a slice plane

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliceWidget#property:Shape#1 hash: ec6865d0d52ae771 -->

```csharp
var shape = new SlicePlane(
    Position: new Point(x: -13624925.727820931, y: 4550341.695170021, z: 56,
        spatialReference: new SpatialReference(wkid: 102100)),
    Tilt: 270,
    Width: 310,
    Height: 190,
    Heading: 45);

sliceAnalysis.Shape = shape;
```

## Adjust the existing shape

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SliceWidget#property:Shape#2 hash: adc1138bd0b23888 -->

```csharp
// A SlicePlane is an immutable record in GeoBlazor, so a changed heading or tilt is a new shape.
SlicePlane? current = sliceAnalysis.Shape;

sliceAnalysis.Shape = new SlicePlane(
    Position: current?.Position,
    Width: current?.Width,
    Height: current?.Height,
    Tilt: 45,
    Heading: 180);
```
