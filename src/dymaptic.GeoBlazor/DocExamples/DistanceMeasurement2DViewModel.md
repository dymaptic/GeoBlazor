## Start an interactive distance measurement

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurement2DViewModel#method:Start#1 hash: 30f8ce76c6615916 -->

```razor
<MapView Longitude="-117.19" Latitude="34.05" Zoom="13">
    @* ArcGIS: new DistanceMeasurement2DViewModel({ view, unit }).start(). In GeoBlazor the view model
       belongs to the widget and takes the unit itself. *@
    <DistanceMeasurement2DWidget>
        <DistanceMeasurement2DViewModel @ref="_viewModel" Unit="SystemOrLengthUnit.UsFeet" />
    </DistanceMeasurement2DWidget>
</MapView>

@code {
    private DistanceMeasurement2DViewModel? _viewModel;

    private async Task StartMeasuring()
    {
        if (_viewModel is not null)
        {
            await _viewModel.Start();
        }
    }
}
```

## Raw measurement values

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurement2DViewModel#property:Measurement#1 hash: fbc3ff3f062b601f -->

```csharp
// ArcGIS watches viewModel.measurement to log each change. GeoBlazor reads the same values when asked,
// in meters, with the geometry the measurement covers.
static async Task PrintMeasurement(DistanceMeasurement2DViewModel viewModel)
{
    LinearMeasurement? measurement = await viewModel.GetMeasurement();

    Console.WriteLine($"Length: {measurement?.Length}");
    Console.WriteLine($"Geometry: {measurement?.Geometry}");
}
```

## The measurement label

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurement2DViewModel#property:MeasurementLabel#1 hash: e1d795b3ff45a598 -->

```csharp
// ArcGIS watches viewModel.measurementLabel. GeoBlazor reads the same formatted label on demand.
static async Task PrintLabel(DistanceMeasurement2DViewModel viewModel)
{
    string? label = await viewModel.GetMeasurementLabel();

    Console.WriteLine($"Label: {label}");
}
```

## The current state

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurement2DViewModel#property:State#1 hash: bc7b52831321e6c1 -->

```csharp
// ArcGIS watches viewModel.state. GeoBlazor reads the same state on demand.
static async Task PrintState(DistanceMeasurement2DViewModel viewModel)
{
    MeasurementViewModelState? state = await viewModel.GetState();

    Console.WriteLine($"Current state: {state}");
}
```

## Measure in yards

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurement2DViewModel#property:Unit#1 hash: 2d9a3ccfd6b0e385 -->

```razor
<MapView Longitude="-117.19" Latitude="34.05" Zoom="13">
    @* ArcGIS passes unit through the view model's constructor; GeoBlazor sets it on the same view model. *@
    <DistanceMeasurement2DWidget>
        <DistanceMeasurement2DViewModel Unit="SystemOrLengthUnit.Yards" />
    </DistanceMeasurement2DWidget>
</MapView>
```

## The units the user may choose from

<!-- key: dymaptic.GeoBlazor.Components.DistanceMeasurement2DViewModel#property:UnitOptions#1 hash: fe58c8a91011b653 -->

```csharp
// ArcGIS logs viewModel.unitOptions.join(", "). GeoBlazor reads the same list on demand.
static async Task PrintUnits(DistanceMeasurement2DViewModel viewModel)
{
    IReadOnlyList<SystemOrLengthUnit>? units = await viewModel.GetUnitOptions();

    Console.WriteLine($"All units: {string.Join(", ", units ?? [])}");
}
```
