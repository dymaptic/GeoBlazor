## Attribute color in a dot density renderer

<!-- key: dymaptic.GeoBlazor.Components.AttributeColorInfo#class:AttributeColorInfo#1 hash: 09555c50b50dbc47 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WorldPopulation/FeatureServer/0">
    @* ArcGIS assigns renderer.attributes = [{ field, label, color }].
       GeoBlazor renders each AttributeColorInfo as a child of the renderer. *@
    <DotDensityRenderer DotValue="1" DotSize="2">
        <AttributeColorInfo Field="POPULATION" Label="Population (2019)" Color="@(new MapColor("gray"))" />
    </DotDensityRenderer>
</FeatureLayer>
```
