## Hide grid control toggles

<!-- key: dymaptic.GeoBlazor.Components.GridControlVisibleElements#class:GridControlVisibleElements#1 hash: 270f921440ccfd2d -->

```razor
@* ArcGIS: gridControls.visibleElements = { dynamicScaleToggle: false, gridEnabledToggle: false }.
   GeoBlazor flattens the visible-elements record into flags on the snapping controls widget. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <SnappingControlsWidget HideGridControlsElementsDynamicScaleToggle="true"
                            ShowGridControlsElementsGridEnabledToggle="false" />
</MapView>
```
