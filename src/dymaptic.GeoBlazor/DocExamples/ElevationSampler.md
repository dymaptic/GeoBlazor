## Sample elevation for a geometry

<!-- key: dymaptic.GeoBlazor.Components.ElevationSampler#class:ElevationSampler#1 hash: 3a9b8b03169da79c -->

```csharp
// ArcGIS: map.ground.createElevationSampler(extent), then sampler.queryElevation(geometry).
// GeoBlazor: an ElevationLayer's sampler is the one that exposes QueryElevation with a typed result.
var elevationLayer = new ElevationLayer(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Elevation/MtBaldy_Elevation/ImageServer");

ElevationSampler? sampler = await elevationLayer.CreateElevationSampler(extent);

Point? zEnrichedPoint = await sampler.QueryElevation(point);
```

## React to a changed elevation

<!-- key: dymaptic.GeoBlazor.Components.ElevationSampler#event:Changed#1 hash: 209a73e54497c2ac -->

```csharp
// ArcGIS: elevationSampler.on("changed", handler). GeoBlazor takes the handler in the constructor.
var sampler = new ElevationSampler(onChangedFunction: () =>
{
    Console.WriteLine("elevation has changed");

    return Task.CompletedTask;
});
```

## Enrich a point with the displayed elevation

<!-- key: dymaptic.GeoBlazor.Components.ElevationSampler#class:ElevationSampler#2 hash: 1c0c30c8c40e3e2a -->

```csharp
// ArcGIS reads view.groundView.elevationSampler and queries it when the sampler changes.
// GeoBlazor creates the sampler from an elevation layer or the ground and raises OnChanged.
ElevationSampler? sampler = await elevationLayer.CreateElevationSampler(extent);

// Enriches the geometry with z-values from the elevation the view displays.
Point? zEnrichedGeometry = await sampler.QueryElevation(point);
```
