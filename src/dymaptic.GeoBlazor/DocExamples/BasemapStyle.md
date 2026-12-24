## Basemap style with a language

<!-- key: dymaptic.GeoBlazor.Components.BasemapStyle#class:BasemapStyle#1 hash: 9d2c1f4e8869f4f2 -->

```razor
@* A basemap styles service style, with place labels in Spanish. *@
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisHumanGeography" Language="es" />
</Basemap>
```

## Place label language

<!-- key: dymaptic.GeoBlazor.Components.BasemapStyle#property:Language#1 hash: 581ec16129f13e50 -->

```razor
@* ArcGIS: basemap.style = { id: "arcgis/outdoor", language: "es" }. Setting language to "local" uses
   the name each place uses for itself, for example "Lisboa" for Lisbon. *@
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisOutdoor" Language="es" />
</Basemap>
```

## Basemap style name

<!-- key: dymaptic.GeoBlazor.Components.BasemapStyle#property:Name#1 hash: 109ec090ca846de0 -->

```razor
@* ArcGIS: basemap.style = { id: "arcgis/navigation-night" }. GeoBlazor names the style through the enum. *@
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisNavigationNight" />
</Basemap>
```

## Basemap places

<!-- key: dymaptic.GeoBlazor.Components.BasemapStyle#property:Places#1 hash: ef3f0809f259022a -->

```razor
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisNavigation" Places="BasemapStylePlace.All" />
</Basemap>
```

## Basemap worldview

<!-- key: dymaptic.GeoBlazor.Components.BasemapStyle#property:Worldview#1 hash: 7ce0607f81a92bc1 -->

```razor
@* The Morocco worldview draws the Western Sahara boundary the way Morocco publishes it. *@
<Basemap>
    <BasemapStyle Name="BasemapStyleName.ArcgisStreets" Worldview="morocco" Language="ar" />
</Basemap>
```
