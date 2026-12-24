## One symbol for every feature

<!-- key: dymaptic.GeoBlazor.Components.Renderers.SimpleRenderer#class:SimpleRenderer#1 hash: 4a775f045fa10b8e -->

```razor
<FeatureLayer Url="http://url.to.service">
    <SimpleRenderer>
        <SimpleMarkerSymbol Size="6" Color="@(new MapColor("black"))">
            <Outline Width="0.5" Color="@(new MapColor("white"))" />
        </SimpleMarkerSymbol>
    </SimpleRenderer>
</FeatureLayer>
```

## Continuous color ramp

<!-- key: dymaptic.GeoBlazor.Components.Renderers.SimpleRenderer#class:SimpleRenderer#2 hash: cd9b3541a975867e -->

```razor
@* A color visual variable on a single fill: population per square kilometer sets the color. *@
<FeatureLayer Url="http://url.to.service">
    <SimpleRenderer>
        <SimpleFillSymbol />
        <ColorVariable Field="POPULATION" NormalizationField="SQ_KM">
            <ColorStop Value="100" Color="@(new MapColor("#fffcd4"))" />
            <ColorStop Value="500" Color="@(new MapColor("#0d2644"))" />
        </ColorVariable>
    </SimpleRenderer>
</FeatureLayer>
```

## Symbol

<!-- key: dymaptic.GeoBlazor.Components.Renderers.SimpleRenderer#property:Symbol#1 hash: cbcda7d0f50d7ae7 -->

```razor
<SimpleRenderer>
    <SimpleFillSymbol Color="@(new MapColor(255, 128, 0, 0.5))">
        <Outline Width="1" Color="@(new MapColor("white"))" />
    </SimpleFillSymbol>
</SimpleRenderer>
```
