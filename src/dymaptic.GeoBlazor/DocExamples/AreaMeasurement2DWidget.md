## Read the measurement result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.AreaMeasurement2DWidget#property:Analysis#1 hash: d50ceec5391a4397 -->

```csharp
// ArcGIS takes the analysis the widget created and watches analysisView.result with reactiveUtils.
// GeoBlazor exposes the analysis on the widget, so its geometry and unit are read when needed.
AreaMeasurementAnalysis? analysis = areaMeasurement.Analysis;

if (analysis is not null)
{
    Console.WriteLine($"Measuring {analysis.Geometry?.Rings.Count} rings in {analysis.Unit}");
}
```

## Measure a polygon

<!-- key: dymaptic.GeoBlazor.Components.Widgets.AreaMeasurement2DWidget#property:Analysis#2 hash: d69a7d1ab71db813 -->

```razor
@* ArcGIS builds the analysis, adds it to the view's analyses, then hands it to the widget. GeoBlazor
   nests the analysis inside the widget and the view picks it up from there. *@
<MapView Longitude="-72.5" Latitude="25" Zoom="4">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <AreaMeasurement2DWidget>
        <AreaMeasurementAnalysis>
            <Polygon Rings="@_rings" />
        </AreaMeasurementAnalysis>
    </AreaMeasurement2DWidget>
</MapView>

@code {
    private readonly List<MapPath> _rings =
    [
        new MapPath(
            new MapPoint(-80.208889, 25.775278),
            new MapPoint(-64.782, 32.293),
            new MapPoint(-66.063889, 18.406389),
            new MapPoint(-80.208889, 25.775278))
    ];
}
```

## Unit from the view model

<!-- key: dymaptic.GeoBlazor.Components.Widgets.AreaMeasurement2DWidget#property:ViewModel#1 hash: 1fc315324fd08b6d -->

```razor
@* ArcGIS sets viewModel.unit on a new widget. GeoBlazor exposes Unit directly on the widget. *@
<AreaMeasurement2DWidget Unit="SystemOrAreaUnit.SquareUsFeet" />
```
