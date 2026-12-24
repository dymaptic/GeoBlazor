## Ground with the world elevation service

<!-- key: dymaptic.GeoBlazor.Components.Ground#class:Ground#1 hash: 85216ed27c6606c5 -->

```razor
@* ArcGIS: new Map({ ground: "world-elevation" }). GeoBlazor spells the same default as a flag. *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <Ground WorldElevation="true" />
    </Map>
</SceneView>
```

## Ground with the world topo-bathymetry service

<!-- key: dymaptic.GeoBlazor.Components.Ground#class:Ground#2 hash: 698b666ba4affd39 -->

```razor
@* ArcGIS: new Map({ ground: "world-topobathymetry" }). *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <Ground WorldTopoBathymetry="true" />
    </Map>
</SceneView>
```

## Set the ground surface color

<!-- key: dymaptic.GeoBlazor.Components.Ground#class:Ground#3 hash: 10abd4a434e30020 -->

```csharp
// ArcGIS: map.ground.surfaceColor = "#004c73". GeoBlazor takes a MapColor and has an awaited
// setter that pushes the change to the JavaScript ground.
await ground.SetSurfaceColor(new MapColor("#004c73"));
```

## Set the ground opacity

<!-- key: dymaptic.GeoBlazor.Components.Ground#class:Ground#4 hash: b06d77b0cf950300 -->

```csharp
// ArcGIS: map.ground.opacity = 0.4.
await ground.SetOpacity(0.4);
double? opacity = await ground.GetOpacity();
```

## Load every ground resource

<!-- key: dymaptic.GeoBlazor.Components.Ground#method:LoadAll#1 hash: 73f1d4cc841fadda -->

```csharp
// ArcGIS: ground.loadAll() with a catch that ignores failed resources. GeoBlazor returns the
// ground and reports a failed resource in LoadStatus, LoadError and LoadWarnings instead of throwing.
Ground? loaded = await ground.LoadAll();

if (loaded?.LoadStatus is LoadStatus.Failed)
{
    // A child elevation layer did not load; the ground itself is still usable.
    string? message = loaded.LoadError?.Message;
    IReadOnlyList<string>? warnings = loaded.LoadWarnings;
}
```

## Query elevation for several points

<!-- key: dymaptic.GeoBlazor.Components.Ground#parameter:QueryElevation.Options#1 hash: 2fc2333de4ccb598 -->

```csharp
// ArcGIS: map.ground.queryElevation(geometry, { returnSampleInfo: true }).
// GeoBlazor takes the same flag as a named parameter and returns a typed result.
var points = new Multipoint(
    points:
    [
        new Point(-86.9252, 27.9883),
        new Point(-86.9265, 27.9894),
        new Point(-86.9292, 27.9923),
        new Point(-86.9324, 27.9960),
        new Point(-86.9359, 27.9992)
    ]);

ElevationQueryResult? result = await ground.QueryElevation(points, returnSampleInfo: true);

if (result?.Geometry is Multipoint sampled)
{
    for (int index = 0; index < sampled.Points!.Count; index++)
    {
        // The sampled points come back with their z-values filled in.
        Point point = sampled.Points[index];
        double? elevation = Math.Round(point.Z ?? 0);
        double resolution = result.SampleInfo![index].DemResolution;
    }
}
```

## Add an elevation layer to the ground

<!-- key: dymaptic.GeoBlazor.Components.Ground#property:Layers#1 hash: 30b3f4440ab483aa -->

```razor
@* ArcGIS: map.ground.layers.add(layer). A child ElevationLayer joins the ground by rendering. *@
<SceneView Longitude="-118.805" Latitude="34.027" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <Ground>
            <ElevationLayer Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
        </Ground>
    </Map>
</SceneView>
```

```csharp
// The same collection from code.
var layer = new ElevationLayer(
    url: "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer");
await ground.AddToLayers(layer);
```
