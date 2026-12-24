## Hide the input section

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:HideInputSection#1 hash: 0c102e51df7f0004 -->

```razor
@* The HTML attribute hide-input-section becomes the HideInputSection parameter. *@
<CoordinateConversionNextWidget Position="OverlayPosition.BottomLeft" HideInputSection="true" />
```

## Hide the capture section

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:HideCaptureSection#1 hash: 292ebfef5ec7f562 -->

```razor
<CoordinateConversionNextWidget Position="OverlayPosition.BottomLeft" HideCaptureSection="true" />
```

## Idle mode

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:Mode#1 hash: 3766afebdfe72d70 -->

```csharp
// The next generation coordinate conversion widget has three modes: click, hybrid and freehand.
coordinateConversion.Mode = Mode.Click;
```

## Hide the settings button

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:HideSettingsButton#1 hash: 4630e77c9f1c08ec -->

```razor
<CoordinateConversionNextWidget Position="OverlayPosition.BottomLeft" HideSettingsButton="true" />
```

## Keep only one format

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:Formats#1 hash: 52cbe67a9b100e29 -->

```csharp
// ArcGIS removes every format whose name is not "xy". GeoBlazor assigns the whole list, so the
// remaining format is the list.
coordinateConversion.Formats = ["xy"];
```

## Remove one format

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:Formats#2 hash: 4ce07a8ef1fa32ed -->

```csharp
// ArcGIS removes the formats named "xy" one by one. GeoBlazor assigns the whole list instead.
coordinateConversion.Formats = (coordinateConversion.Formats ?? [])
    .Where(format => format != "xy")
    .ToList();
```

## Location symbol

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:LocationSymbol#1 hash: 87ff8cdfacd1870d -->

```csharp
// ArcGIS: locationSymbol = { type: "simple-marker", style: "x" }. GeoBlazor takes the marker itself.
coordinateConversion.LocationSymbol = new SimpleMarkerSymbol(style: SimpleMarkerSymbolStyle.X);
```

## Current location

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:CurrentLocation#1 hash: 8e010cd838f6eecf -->

```csharp
// ArcGIS: currentLocation = { x, y, spatialReference: { wkid: 4326 } }. A Point carries the same values.
coordinateConversion.CurrentLocation = new Point(x: 77.0369, y: 38.9072,
    spatialReference: SpatialReference.Wgs84);
```

## Single conversion format

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CoordinateConversionNextWidget#property:Conversions#1 hash: d0dc63833cc621e7 -->

```csharp
// ArcGIS: conversions = ["mgrs"]. Each conversion names the format it renders.
coordinateConversion.Conversions = new List<Conversion> { new(format: "mgrs") };
```
