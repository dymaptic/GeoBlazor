## Ground view elevation sampler

<!-- key: dymaptic.GeoBlazor.Components.GroundView#property:ElevationSampler#1 hash: c9e7214549ec9d6d -->

```razor
<SceneView @ref="_view" Longitude="-117.18" Latitude="34.06" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        <Ground WorldElevation="true" />
    </Map>
</SceneView>

@code {
    private SceneView _view = default!;

    private async Task SampleElevationAsync()
    {
        // ArcGIS reads view.groundView.elevationSampler and listens for its 'changed' event.
        // GeoBlazor exposes the same sampler; its OnChanged callback replaces the listener.
        GroundView? groundView = _view.GroundView;

        if (groundView?.ElevationSampler is ElevationSampler sampler)
        {
            Point? elevated = await sampler.QueryElevation(new Point(-117.18, 34.06));
            double? elevation = elevated?.Z;
        }
    }
}
```
