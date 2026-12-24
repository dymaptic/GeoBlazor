## Start the view model

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurement2DViewModel#method:Start#1 hash: d99fd2baa7bb8347 -->

```csharp
// ArcGIS: new AreaMeasurement2DViewModel({ view, unit }) then start(). GeoBlazor's widget owns the view
// model and starts it for the user.
AreaMeasurement2DViewModel viewModel = new(unit: SystemOrAreaUnit.SquareYards);

await viewModel.Start();
```

## Read the raw measurement

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurement2DViewModel#property:Measurement#1 hash: 4c03aa5330360205 -->

```csharp
// ArcGIS watches viewModel.measurement with reactiveUtils. GeoBlazor has no watcher; read the current value
// from the widget's view model, for example when the widget reports a property change.
IWidgetAreaMeasurement? measurement = areaMeasurementWidget.ViewModel?.Measurement;

Console.WriteLine($"Area: {measurement?.Area}, Perimeter: {measurement?.Perimeter}");
```

## Read the formatted measurement label

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurement2DViewModel#property:MeasurementLabel#1 hash: 09666b1756577550 -->

```csharp
// ArcGIS watches viewModel.measurementLabel with reactiveUtils. GeoBlazor has no watcher; read the current
// value from the widget's view model after the user finishes drawing.
AreaMeasurementLabel? label = areaMeasurementWidget.ViewModel?.MeasurementLabel;

Console.WriteLine($"Area: {label?.Area}, Perimeter: {label?.Perimeter}");
```

## Read the widget state

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurement2DViewModel#property:State#1 hash: cc22394cb7c6ec1c -->

```csharp
// ArcGIS watches viewModel.state with reactiveUtils. GeoBlazor exposes the same state on the view model.
MeasurementViewModelState? state = areaMeasurementWidget.ViewModel?.State;

Console.WriteLine($"Current state: {state}");
```

## Set the measurement unit

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurement2DViewModel#property:Unit#1 hash: 647db119fc5082f3 -->

```razor
@* ArcGIS creates the widget with a view model whose unit is square US feet. GeoBlazor takes the unit directly. *@
<AreaMeasurement2DWidget Unit="SystemOrAreaUnit.SquareUsFeet" />
```

## Read the available units

<!-- key: dymaptic.GeoBlazor.Components.AreaMeasurement2DViewModel#property:UnitOptions#1 hash: 00f487eac4d545b5 -->

```csharp
// ArcGIS reads viewModel.unitOptions. GeoBlazor exposes the same list on the view model and on the widget.
IReadOnlyList<SystemOrAreaUnit>? units = areaMeasurementWidget.ViewModel?.UnitOptions;

Console.WriteLine($"All units: {string.Join(", ", units ?? [])}");
```
