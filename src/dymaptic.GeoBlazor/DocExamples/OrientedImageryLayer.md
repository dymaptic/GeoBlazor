## Oriented imagery layer from a service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#class:OrientedImageryLayer#1 hash: a374779e504ac750 -->

```razor
@* ArcGIS loads the class with $arcgis.import(); GeoBlazor's component is already there. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <OrientedImageryLayer Url="url-to-oriented-imagery-service" />
    </Map>
</MapView>
```

## Oriented imagery layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#class:OrientedImageryLayer#2 hash: 3bf827fd19f70e85 -->

```razor
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        @* A hosted Feature Layer with an oriented imagery sublayer in ArcGIS Online. *@
        <OrientedImageryLayer>
            <PortalItem PortalItemId="2c65c47b75654a078038abae52c58f70" />
        </OrientedImageryLayer>
    </Map>
</MapView>
```

## Service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#property:Url#1 hash: a5aab714ee0626c4 -->

```razor
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <OrientedImageryLayer Url="url-to-oriented-imagery-service" />
    </Map>
</MapView>
```

## Camera pitch

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#property:CameraPitch#1 hash: 17b9f3fb3ee35081 -->

```razor
@* Adds a pitch value to images that have no cameraPitch of their own. *@
<OrientedImageryLayer Url="url-to-oriented-imagery-service" CameraPitch="90" />
```

## Camera heading

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#property:CameraHeading#1 hash: b27bf48bb09ec918 -->

```razor
@* Points images that have no cameraHeading of their own to the north. *@
<OrientedImageryLayer Url="url-to-oriented-imagery-service" CameraHeading="90" />
```

## Camera height

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#property:CameraHeight#1 hash: b6f921e7c667e869 -->

```razor
@* Adds a height value to images that have no cameraHeight of their own. *@
<OrientedImageryLayer Url="url-to-oriented-imagery-service" CameraHeight="100" />
```

## Camera roll

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#property:CameraRoll#1 hash: f3ce9cceb6831cce -->

```razor
@* Adds a roll value to images that have no cameraRoll of their own. *@
<OrientedImageryLayer Url="url-to-oriented-imagery-service" CameraRoll="0" />
```

## Coverage percent

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#property:CoveragePercent#1 hash: 896f9c6876e3e950 -->

```razor
@* Adds a coverage percentage to image footprints that have none. *@
<OrientedImageryLayer Url="url-to-oriented-imagery-service" CoveragePercent="40" />
```

## Far distance

<!-- key: dymaptic.GeoBlazor.Components.Layers.OrientedImageryLayer#property:FarDistance#1 hash: e9603b692cf31724 -->

```razor
@* Adds a far distance to features that have none. *@
<OrientedImageryLayer Url="url-to-oriented-imagery-service" FarDistance="60" />
```
