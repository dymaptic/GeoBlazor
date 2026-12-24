## Reduce features by selection

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionSelection#class:FeatureReductionSelection#1 hash: 356fa9c84a3a3610 -->

```razor
@* ArcGIS assigns layer.featureReduction = { type: "selection" }; GeoBlazor renders the reduction as a child of the layer. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    <FeatureReductionSelection />
</FeatureLayer>
```

## The reduction type is the component

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionSelection#property:Type#1 hash: c122574d9c4aed13 -->

```razor
@* ArcGIS names the reduction with type: "selection"; in GeoBlazor the component you render is the type. *@
<FeatureReductionSelection />
```
