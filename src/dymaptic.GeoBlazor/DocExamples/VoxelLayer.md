## Voxel layer over a vector tile basemap

<!-- key: dymaptic.GeoBlazor.Components.Layers.VoxelLayer#class:VoxelLayer#1 hash: 1ac02a4a38c391bd -->

```razor
@* A basemap of its own base layer goes inside Basemap; the voxel layer is a map layer. *@
<SceneView CameraHeading="0" CameraTilt="45">
    <Map>
        <Basemap>
            <VectorTileLayer Url="https://basemaps.arcgis.com/arcgis/rest/services/OpenStreetMap_GCS_v2/VectorTileServer" />
        </Basemap>
        <VoxelLayer Url="https://tiles.arcgis.com/tiles/z2tnIkrLQ2BRzr6P/arcgis/rest/services/EMU_Caribbean_Voxel/SceneServer" />
    </Map>
</SceneView>
```

## Voxel layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.VoxelLayer#class:VoxelLayer#2 hash: 495d0425caaf364b -->

```razor
<SceneView CameraHeading="0" CameraTilt="45">
    <Map>
        <VoxelLayer>
            <PortalItem PortalItemId="3a922ed0c7a8489ea4fbe8747ac560ba" />
        </VoxelLayer>
    </Map>
</SceneView>
```

## Print the layer's field names

<!-- key: dymaptic.GeoBlazor.Components.Layers.VoxelLayer#property:Fields#1 hash: 2169033187ae7267 -->

```csharp
// ArcGIS waits for layer.when() and reads layer.fields; GeoBlazor awaits GetFields().
foreach (Field field in await layer.GetFields() ?? [])
{
    Console.WriteLine(field.Name);
}
```

## Time offset

<!-- key: dymaptic.GeoBlazor.Components.Layers.VoxelLayer#property:TimeOffset#1 hash: 11c2d19d635045a2 -->

```razor
@* Shifts the layer's time dimension forward by two years. *@
<VoxelLayer Url="https://tiles.arcgis.com/tiles/z2tnIkrLQ2BRzr6P/arcgis/rest/services/EMU_Caribbean_Voxel/SceneServer"
            TimeOffset="@_twoYears" />

@code {
    private readonly TimeInterval _twoYears = new(unit: TemporalTime.Years, value: 2);
}
```

## Draw the last time stop, ignoring the view's time

<!-- key: dymaptic.GeoBlazor.Components.Layers.VoxelLayer#property:TimeExtent#1 hash: 6ee2ee8b112d3841 -->

```csharp
// ArcGIS sets useViewTime = false and pins timeExtent to the last stop.
await layer.SetUseViewTime(false);

TimeInfo? timeInfo = await layer.GetTimeInfo();
DateTime lastStop = timeInfo!.Stops!.Last();

await layer.SetTimeExtent(new TimeExtent(lastStop, lastStop));
```

## Read whether the layer follows the view's time

<!-- key: dymaptic.GeoBlazor.Components.Layers.VoxelLayer#property:UseViewTime#1 hash: 010cc1adfb87d3a4 -->

```csharp
// ArcGIS reads layer.useViewTime directly; GeoBlazor awaits GetUseViewTime().
if (await layer.GetUseViewTime() == true)
{
    TimeExtent? viewTimeExtent = await view.GetTimeExtent();
    Console.WriteLine($"Displaying data between {viewTimeExtent?.Start} and {viewTimeExtent?.End}");
}
```

## Time slider over the layer's time stops

<!-- key: dymaptic.GeoBlazor.Components.Layers.VoxelLayer#property:TimeInfo#1 hash: bf27917608665cb3 -->

```razor
@* The slider takes the layer's full time extent and its stops, so both move through the same times. *@
<SceneView CameraHeading="0" CameraTilt="45">
    <Map>
        <VoxelLayer @ref="voxelLayer"
                    Url="https://tiles.arcgis.com/tiles/z2tnIkrLQ2BRzr6P/arcgis/rest/services/EMU_Caribbean_Voxel/SceneServer" />
    </Map>
</SceneView>
<TimeSliderWidget @ref="timeSlider" Mode="TimeSliderMode.Instant" PlayRate="3000" />

@code {
    private VoxelLayer? voxelLayer;
    private TimeSliderWidget? timeSlider;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || voxelLayer is null || timeSlider is null)
        {
            return;
        }

        TimeInfo? timeInfo = await voxelLayer.GetTimeInfo();
        await timeSlider.SetFullTimeExtent(timeInfo?.FullTimeExtent);
        await timeSlider.SetStops(new StopsByDates(timeInfo?.Stops?.ToList()));
    }
}
```
