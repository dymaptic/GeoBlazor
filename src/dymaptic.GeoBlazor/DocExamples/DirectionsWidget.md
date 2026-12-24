## Distance unit

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DirectionsWidget#property:Unit#1 hash: 5e1f6f207889546f -->

```razor
@* ArcGIS: unit: "nautical-miles". GeoBlazor uses the SystemOrLengthUnit enum. *@
<DirectionsWidget Unit="SystemOrLengthUnit.NauticalMiles" RouteLayerItemId="e9b9c1e4d5e14bbda1e0e4b0a1e4e2a8" />
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DirectionsWidget#property:HeadingLevel#1 hash: 6c66ba04a6aebdab -->

```razor
@* The address text renders as an h3. *@
<DirectionsWidget HeadingLevel="HeadingLevel.H3" />
```

## Directions for a layer already in the map

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DirectionsWidget#property:MapLayerId#1 hash: 760c87bc4ea3e2e2 -->

```razor
@* The HTML sample names a route layer of an existing map by id; MapLayerId does the same. *@
<MapView Longitude="-118" Latitude="34" Zoom="10">
    <Map>
        <PortalItem PortalItemId="28c1e2519ee44e93b42c8adbee0d4dd0" />
    </Map>
    <DirectionsWidget Position="OverlayPosition.TopRight" MapLayerId="19e2cba6c23-layer-2" />
</MapView>
```

## Directions with an API key

<!-- key: dymaptic.GeoBlazor.Components.Widgets.DirectionsWidget#property:ApiKey#1 hash: a835ea34c634e051 -->

```razor
@* The API key lets the widget call the routing service without a signed-in user. *@
<MapView Longitude="-118" Latitude="34" Zoom="10">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisStreets" />
        </Basemap>
    </Map>
    <DirectionsWidget Position="OverlayPosition.TopRight" ApiKey="YOUR_API_KEY" />
</MapView>
```
