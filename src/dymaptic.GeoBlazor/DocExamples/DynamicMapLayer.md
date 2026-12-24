## Two sublayers over one map service layer

<!-- key: dymaptic.GeoBlazor.Components.DynamicMapLayer#class:DynamicMapLayer#1 hash: 74afc554e56ceb69 -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer">
    @* ArcGIS gives each sublayer an id, a definition expression, a renderer, and a source of type
       { type: "map-layer", mapLayerId }. Both sublayers point at the same map service layer and differ
       in their definition expression. *@
    <Sublayer SublayerId="10" DefinitionExpression="POP &lt; 50000">
        <DynamicMapLayer MapLayerId="0" />
    </Sublayer>
    <Sublayer SublayerId="11" DefinitionExpression="GRADUATED_HS &gt; 0.449">
        <DynamicMapLayer MapLayerId="0" />
    </Sublayer>
</MapImageLayer>
```
