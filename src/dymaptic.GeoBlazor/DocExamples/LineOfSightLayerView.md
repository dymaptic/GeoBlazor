## Line of sight layer view

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightLayerView#class:LineOfSightLayerView#1 hash: ac5c4b484a92bf2d -->

```razor
@* ArcGIS adds the layer to the map and awaits view.whenLayerView(layer). GeoBlazor renders the
   layer as a child of the map and hands the layer view to the create event. *@
<SceneView Longitude="-117.18" Latitude="34.06" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
        <LineOfSightLayer OnLayerViewCreate="OnLayerViewCreate" />
    </Map>
</SceneView>

@code {
    private LineOfSightLayerView? _layerView;

    private void OnLayerViewCreate(LayerViewCreateEvent createEvent)
    {
        _layerView = createEvent.LayerView as LineOfSightLayerView;
    }
}
```

## Line of sight layer view result by index

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightLayerView#property:Results#1 hash: bc15efd4ad926d18 -->

```csharp
// ArcGIS: layerView.results.at(targetIdx).
LineOfSightAnalysisResult? result = _layerView?.Results?[targetIdx];
```

## Line of sight layer view result for a target

<!-- key: dymaptic.GeoBlazor.Components.LineOfSightLayerView#property:Results#2 hash: 51287a58bbd36baf -->

```csharp
// ArcGIS: layerView.results.find((result) => result.target === targetObject).
LineOfSightAnalysisResult? result = _layerView?.Results?
    .FirstOrDefault(candidate => candidate.Target == targetObject);
```
