## Snapping controls beside an editor

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SnappingControlsWidget#class:SnappingControlsWidget#1 hash: fd9491d5820aae81 -->

```razor
@* ArcGIS adds the Editor and SnappingControls to view.ui and shares the editor's snapping options.
   GeoBlazor renders both as children of the view and takes the same shared options. *@
<MapView Longitude="-117.1968" Latitude="34.0571" Zoom="12">
    <Map />
    <EditorWidget @ref="editor" />
    <SnappingControlsWidget SnappingOptions="@editor?.SnappingOptions" />
</MapView>

@code {
    private EditorWidget? editor;
}
```

## Snapping controls for a sketch view model

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SnappingControlsWidget#class:SnappingControlsWidget#2 hash: 16699a3e664afc64 -->

```razor
@* The widgets share one SnappingOptions instance, as in the ArcGIS sample. *@
<MapView Longitude="-117.1968" Latitude="34.0571" Zoom="12">
    <Map>
        <GraphicsLayer />
    </Map>
    <SketchWidget @ref="sketch" Layer="graphicsLayer" />
    <SnappingControlsWidget SnappingOptions="@sketch?.ViewModel?.SnappingOptions" />
</MapView>
```
