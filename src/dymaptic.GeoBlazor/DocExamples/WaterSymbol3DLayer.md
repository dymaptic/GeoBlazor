## Water symbol on a polygon layer

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WaterSymbol3DLayer#class:WaterSymbol3DLayer#1 hash: 9e05cb115f75ceca -->

```razor
@* ArcGIS builds a polygon-3d symbol with a water symbol layer; GeoBlazor nests the same parts. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WorldWater/FeatureServer/0">
    <SimpleRenderer>
        <PolygonSymbol3D>
            <WaterSymbol3DLayer WaveDirection="180"
                                Color="@(new MapColor("#5975a3"))"
                                WaveStrength="WaveStrength.Moderate"
                                WaterbodySize="WaterBodySize.Small" />
        </PolygonSymbol3D>
    </SimpleRenderer>
</FeatureLayer>
```

## Water body size

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WaterSymbol3DLayer#property:WaterbodySize#1 hash: 5a231ed59a5b20e0 -->

```razor
@* "large" gives an ocean-sized body of water; GeoBlazor uses the WaterBodySize enum. *@
<WaterSymbol3DLayer WaterbodySize="WaterBodySize.Large" />
```

## Wave strength

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WaterSymbol3DLayer#property:WaveStrength#1 hash: e86e390f0307000f -->

```razor
@* "slight" waves; the WaveStrength enum also carries Calm, Rippled and Moderate. *@
<WaterSymbol3DLayer WaveStrength="WaveStrength.Slight" />
```

## Wave direction

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WaterSymbol3DLayer#property:WaveDirection#1 hash: d2b3c60a72ad4ac9 -->

```razor
@* The direction the waves travel, in degrees. *@
<WaterSymbol3DLayer WaveDirection="215" />
```

## Water color

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WaterSymbol3DLayer#property:Color#1 hash: b6d989129203ef7a -->

```razor
@* MapColor converts from a hex string. *@
<WaterSymbol3DLayer Color="@(new MapColor("#005b66"))" />
```
