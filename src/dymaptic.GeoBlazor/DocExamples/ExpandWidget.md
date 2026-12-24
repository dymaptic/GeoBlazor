## Keep the expander open while a search is active

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ExpandWidget#property:CloseOnEscDisabled#2 hash: 482a60f3ea2594dd -->

```razor
@* ArcGIS assigns a function to closeOnEscDisabled. GeoBlazor has OnCloseOnEscDisabledFunction,
   which answers the same question each time the key is pressed. *@
<ExpandWidget @ref="expand" Position="OverlayPosition.TopRight">
    <SearchWidget @ref="search" />
</ExpandWidget>

@code {
    private ExpandWidget? expand;
    private SearchWidget? search;

    // Component references are filled after the first render, so the handler is attached there.
    protected override void OnAfterRender(bool firstRender)
    {
        if (firstRender && expand is not null)
        {
            expand.OnCloseOnEscDisabledFunction =
                _ => Task.FromResult(search?.ActiveMenu != ActiveMenu.None);
        }
    }
}
```

## Never close the expander on Escape

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ExpandWidget#property:CloseOnEscDisabled#1 hash: 4bd36ec9ae78bfb2 -->

```razor
@* The HTML attribute close-on-esc-disabled becomes the CloseOnEscDisabled parameter. *@
<ExpandWidget Position="OverlayPosition.TopRight" CloseOnEscDisabled="true">
    <SearchWidget />
</ExpandWidget>
```

## Group two expanders in one corner

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ExpandWidget#property:Group#1 hash: c7ef708f13e08460 -->

```razor
@* Expanders that share a Group stack together in the same slot. *@
<MapView Longitude="-118" Latitude="34" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <ExpandWidget Position="OverlayPosition.TopLeft" Group="top-left" Expanded="true">
        <LayerListWidget />
    </ExpandWidget>
    <ExpandWidget Position="OverlayPosition.TopLeft" Group="top-left">
        <BasemapGalleryWidget />
    </ExpandWidget>
</MapView>
```
