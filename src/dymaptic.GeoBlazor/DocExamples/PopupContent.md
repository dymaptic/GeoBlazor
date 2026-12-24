## Default popup instructions

<!-- key: dymaptic.GeoBlazor.Components.PopupContent#class:PopupContent#1 hash: cf21b9e1c4bf1076 -->

```razor
@* ArcGIS sets component.content to a string shown until a PopupTemplate overrides it.
   GeoBlazor takes the same string on the popup widget. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <PopupWidget>
        <PopupContent PopupContentString="Click a feature on the map to view its attributes" />
    </PopupWidget>
</MapView>
```
