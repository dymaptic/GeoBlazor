## Cluster a layer's features

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#class:FeatureReductionCluster#1 hash: 626ca966082be011 -->

```razor
<MapView Longitude="-117.195" Latitude="34.05" Zoom="12">
    <Map>
        @* ArcGIS assigns layer.featureReduction = { type: "cluster", … }; GeoBlazor renders the reduction as a child of the layer. *@
        <FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
            <FeatureReductionCluster ClusterRadius="120px">
                <PopupTemplate StringContent="This cluster represents <b>{cluster_count}</b> features."
                               FieldInfos="@([new FieldInfo("cluster_count", Format: new FieldInfoFormat(places: 0, digitSeparator: true))])" />
            </FeatureReductionCluster>
        </FeatureLayer>
    </Map>
</MapView>
```

## Keep the maximum cluster size in step with the radius

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:ClusterMaxSize#1 hash: 08fc4aee6df5261d -->

```razor
@* A larger radius collects more features, so the cap on a cluster's drawn size has to grow with it. *@
<FeatureReductionCluster ClusterRadius="50px" ClusterMaxSize="32px" />
```

## Larger clusters when labels are on

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:ClusterMinSize#1 hash: ae2b3f44e28863b9 -->

```razor
@* A larger clusterMinSize leaves room for the count label inside the smallest cluster. *@
<FeatureReductionCluster ClusterMinSize="24px" LabelsVisible="true" />
```

## Cluster radius in points

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:ClusterRadius#1 hash: 5b74d19373b851f8 -->

```razor
@* ArcGIS accepts a bare number for clusterRadius and reads it as points; GeoBlazor spells the unit out. *@
<FeatureReductionCluster ClusterRadius="40pt" ClusterMaxSize="24pt" />
```

## Cluster radius in pixels

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:ClusterRadius#2 hash: 791fbe3e5c12be48 -->

```razor
<FeatureReductionCluster ClusterRadius="120px" ClusterMaxSize="80px" />
```

## Label each cluster with its count

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:LabelingInfo#1 hash: 63b0326bfaa2003d -->

```razor
@* ArcGIS passes an array of label classes in labelingInfo; GeoBlazor renders each LabelClass as a child. *@
<FeatureReductionCluster LabelsVisible="true">
    <LabelClass DeconflictionStrategy="LabelClassDeconflictionStrategy.None"
                LabelPlacement="LabelPlacement.CenterCenter">
        <LabelExpressionInfo Expression="$feature.cluster_count" />
        <TextSymbol Color="@(new MapColor("white"))"
                    HaloColor="@(new MapColor("black"))"
                    HaloSize="1">
            <MapFont Size="12" />
        </TextSymbol>
    </LabelClass>
</FeatureReductionCluster>
```

## Turn cluster labels off and keep the label classes

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:LabelsVisible#1 hash: 3aa7fd6bb873b389 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    <FeatureReductionCluster @ref="_cluster" LabelsVisible="true" />
</FeatureLayer>

@code {
    private FeatureReductionCluster? _cluster;

    private async Task HideLabelsAsync()
    {
        // ArcGIS clones featureReduction, sets labelsVisible = false, and puts the clone back on the layer.
        // GeoBlazor sends the one change and leaves the label classes in place.
        await _cluster!.SetLabelsVisible(false);
    }
}
```

## Stop clustering once the reader zooms in

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:MaxScale#1 hash: f4071f9464fbfbe0 -->

```razor
@* Past 1:50,000 the layer draws its own features again; below it the clusters show. *@
<FeatureReductionCluster MaxScale="50000" />
```

## Turn cluster popups off and keep the template

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:PopupEnabled#1 hash: 0872328d4bc5a26f -->

```csharp
var cluster = new FeatureReductionCluster();

// ArcGIS clones featureReduction, sets popupEnabled = false, and puts the clone back on the layer.
// GeoBlazor sends the one change and leaves PopupTemplate in place.
await cluster.SetPopupEnabled(false);
```

## Popup with the count of features in the cluster

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:PopupTemplate#1 hash: 6556d32f2852ca1b -->

```razor
<FeatureReductionCluster>
    <PopupTemplate StringContent="This cluster represents {cluster_count} earthquakes." />
</FeatureReductionCluster>
```

## Popup with two paragraphs of text

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:PopupTemplate#2 hash: 67fa06c39d7289fe -->

```razor
@* ArcGIS passes an array of text popup elements; GeoBlazor renders each TextContent as a child. *@
<FeatureReductionCluster>
    <PopupTemplate>
        <TextContent Text="This cluster represents <b>{cluster_count}</b> features." />
        <TextContent Text="The predominant place of worship in this cluster is <b>{cluster_type_religion}</b>." />
    </PopupTemplate>
</FeatureReductionCluster>
```

## Popup with text and a field list

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:PopupTemplate#3 hash: 88a0d67bd20a4c47 -->

```razor
<FeatureReductionCluster>
    <PopupTemplate>
        <TextContent Text="This cluster represents <b>{cluster_count}</b> weather stations." />
        <FieldsContent FieldInfos="@([
            new FieldInfo("cluster_avg_WIND_SPEED", "Average wind speed (km/h)", Format: new FieldInfoFormat(places: 0)),
            new FieldInfo("cluster_avg_WIND_DIRECT", "Average wind direction (degrees)", Format: new FieldInfoFormat(places: 0)),
            new FieldInfo("cluster_avg_TEMP", "Average temperature (°F)", Format: new FieldInfoFormat(places: 0))
        ])" />
    </PopupTemplate>
</FeatureReductionCluster>
```

## Formatted cluster count

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:PopupTemplate#4 hash: 63c55f94a43124f6 -->

```razor
@* The field info gives cluster_count a thousands separator and no decimals. *@
<FeatureReductionCluster>
    <PopupTemplate StringContent="This cluster represents <b>{cluster_count}</b> features."
                   FieldInfos="@([new FieldInfo("cluster_count", Format: new FieldInfoFormat(places: 0, digitSeparator: true))])" />
</FeatureReductionCluster>
```

## Popup with the cluster average of the rendered field

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:PopupTemplate#5 hash: 5acbfed870361b60 -->

```razor
@* The renderer maps Temperature, so the cluster popup can read the cluster_avg_ form of that field. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WeatherStations/FeatureServer/0">
    <SimpleRenderer>
        <SimpleMarkerSymbol Size="8" />
        <ColorVariable Field="Temperature">
            <ColorStop Value="32" Color="@(new MapColor("blue"))" Label="< 32° F" />
            <ColorStop Value="90" Color="@(new MapColor("red"))" Label="> 90° F" />
        </ColorVariable>
    </SimpleRenderer>
    <FeatureReductionCluster>
        <PopupTemplate FieldInfos="@([
            new FieldInfo("cluster_count", Format: new FieldInfoFormat(places: 0, digitSeparator: true)),
            new FieldInfo("cluster_avg_Temperature", Format: new FieldInfoFormat(places: 1))
        ])">
            <TextContent Text="This cluster represents <b>{cluster_count}</b> features." />
            <TextContent Text="The average temperature in this cluster is <b>{cluster_avg_Temperature}° F</b>." />
        </PopupTemplate>
    </FeatureReductionCluster>
</FeatureLayer>
```

## Color clusters along a ramp

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:Renderer#1 hash: 514ebbc781669d41 -->

```razor
@* A fixed cluster size leaves the color ramp to carry cluster_count. *@
<FeatureReductionCluster ClusterMinSize="16" ClusterMaxSize="16">
    <SimpleRenderer>
        <SimpleFillSymbol>
            <Outline Color="@(new MapColor("white"))" Width="0.5" />
        </SimpleFillSymbol>
        <ColorVariable Field="cluster_count">
            <ColorStop Value="1" Color="@(new MapColor("white"))" />
            <ColorStop Value="1000" Color="@(new MapColor("blue"))" />
        </ColorVariable>
    </SimpleRenderer>
</FeatureReductionCluster>
```

## Fall back to the layer's own cluster style

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:Renderer#2 hash: 221a17cdcb883f2b -->

```csharp
var cluster = new FeatureReductionCluster();

// ArcGIS: featureReduction.renderer = null. The style is then inferred from the layer's own renderer again.
await cluster.SetRenderer(null);
```

## Square cluster symbol

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:Symbol#1 hash: c663624aee3ca502 -->

```razor
<FeatureReductionCluster>
    <SimpleMarkerSymbol Color="@(new MapColor("yellow"))" Style="SimpleMarkerSymbolStyle.Square">
        <Outline Color="@(new MapColor("orange"))" Width="4" />
    </SimpleMarkerSymbol>
</FeatureReductionCluster>
```

## Cluster with the default radius

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionCluster#property:Type#1 hash: a5d46e624847dccf -->

```razor
@* ArcGIS: { type: "cluster" } and nothing else, which leaves the default 80px radius. In GeoBlazor the component type is the choice. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    <FeatureReductionCluster />
</FeatureLayer>
```
