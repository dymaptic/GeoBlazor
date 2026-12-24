## Read the measurement result

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DistanceMeasurement2DWidget#property:Analysis#1 hash: 1be4f279cebe611c -->

```csharp
// ArcGIS takes the analysis the widget created and watches analysisView.result with reactiveUtils.
// GeoBlazor exposes the analysis on the widget, so its geometry and unit are read when needed.
DistanceMeasurementAnalysis? analysis = distanceMeasurement.Analysis;

if (analysis is not null)
{
    Console.WriteLine($"Measuring {analysis.Geometry?.Paths.Count} paths in {analysis.Unit}");
}
```

## Measure a line in miles

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DistanceMeasurement2DWidget#property:Analysis#2 hash: e9090b7c88cba458 -->

```razor
@* ArcGIS builds the analysis, adds it to the view's analyses, then hands it to the widget. GeoBlazor
   nests the analysis inside the widget and the view picks it up from there. *@
<MapView Longitude="-97.6" Latitude="36.5" Zoom="4">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <DistanceMeasurement2DWidget>
        <DistanceMeasurementAnalysis Unit="SystemOrLengthUnit.Miles">
            <Polyline Paths="@_paths" />
        </DistanceMeasurementAnalysis>
    </DistanceMeasurement2DWidget>
</MapView>

@code {
    private readonly List<MapPath> _paths =
    [
        new MapPath(new MapPoint(-118.25, 34.05), new MapPoint(-77.02, 38.90))
    ];
}
```

## Unit from the view model

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DistanceMeasurement2DWidget#property:ViewModel#1 hash: f550692dc266dd95 -->

```razor
@* ArcGIS sets viewModel.unit on a new widget. GeoBlazor exposes Unit directly on the widget. *@
<DistanceMeasurement2DWidget Unit="SystemOrLengthUnit.Feet" />
```
