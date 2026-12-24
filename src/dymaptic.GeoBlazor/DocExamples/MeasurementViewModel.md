## Measurement widget with a starting tool

<!-- key: dymaptic.GeoBlazor.Components.MeasurementViewModel#property:ActiveTool#1 hash: 565310e492c9355c -->

```razor
@* ArcGIS: new Measurement({ viewModel: { view, activeTool: "direct-line" } }).
   GeoBlazor takes the tool on the widget, which owns its view model. *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
    </Map>
    <MeasurementWidget ActiveTool="MeasurementTool.DirectLine" Position="OverlayPosition.TopRight" />
</SceneView>
```

## Read the active measurement view model

<!-- key: dymaptic.GeoBlazor.Components.MeasurementViewModel#property:ActiveViewModel#1 hash: 90d3ee5062b5309b -->

```csharp
// ArcGIS logs measurement.viewModel.activeViewModel after starting the area tool.
var measurementViewModel = new MeasurementViewModel(
    activeTool: MeasurementTool.Area,
    areaUnit: SystemOrAreaUnit.SquareUsFeet);

IViewModel? activeViewModel = measurementViewModel.ActiveViewModel;
```

## Area unit

<!-- key: dymaptic.GeoBlazor.Components.MeasurementViewModel#property:AreaUnit#1 hash: cc95ed655d07b0db -->

```csharp
// ArcGIS: viewModel.areaUnit = "square-us-feet".
await measurementViewModel.SetAreaUnit(SystemOrAreaUnit.SquareUsFeet);

SystemOrAreaUnit? areaUnit = measurementViewModel.AreaUnit;
```

## Linear unit

<!-- key: dymaptic.GeoBlazor.Components.MeasurementViewModel#property:LinearUnit#1 hash: 1c724875616f98a3 -->

```csharp
// ArcGIS: viewModel.linearUnit = "yards".
await measurementViewModel.SetLinearUnit(SystemOrLengthUnit.Yards);

SystemOrLengthUnit? linearUnit = measurementViewModel.LinearUnit;
```

## Watch the measurement state

<!-- key: dymaptic.GeoBlazor.Components.MeasurementViewModel#property:State#1 hash: f3caeef1d8b5afe0 -->

```csharp
// ArcGIS watches viewModel.state with reactiveUtils. GeoBlazor has no watcher; read State
// when you need it, for example after a measurement completes.
MeasurementViewModelState? state = measurementViewModel.State;
```
