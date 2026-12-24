## Binning with a color ramp and a popup

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#class:FeatureReductionBinning#1 hash: eff9fad46be3f2ab -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/ArcGIS/rest/services/NYC_motor_crashes/FeatureServer/0">
    @* ArcGIS assigns layer.featureReduction = { type: "binning", … }; GeoBlazor renders it as a child. *@
    <FeatureReductionBinning FixedBinLevel="6">
        <AggregateField Name="aggregateCount" StatisticType="AggregateStatisticType.Count" />
        <SimpleRenderer>
            <SimpleFillSymbol>
                <Outline Color="@(new MapColor("white"))" Width="0.5" />
            </SimpleFillSymbol>
            <ColorVariable Field="aggregateCount">
                <ColorStop Value="1" Color="@(new MapColor("white"))" />
                <ColorStop Value="1000" Color="@(new MapColor("blue"))" />
            </ColorVariable>
        </SimpleRenderer>
        <PopupTemplate StringContent="This bin contains <b>{aggregateCount}</b> features."
                       FieldInfos="@([
                           new FieldInfo("aggregateCount", "Features",
                               Format: new FieldInfoFormat(digitSeparator: true, places: 0))
                       ])" />
    </FeatureReductionBinning>
</FeatureLayer>
```

## Add a field configuration

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:FieldConfigurations#1 hash: 264afa19b5372d14 -->

```csharp
// ArcGIS clones the fieldConfigurations array and pushes the new entry;
// GeoBlazor appends to the live collection once the field has no configuration yet.
FieldConfiguration? existing = await featureReduction.GetFieldConfiguration("population");

if (existing is null)
{
    await featureReduction.AddToFieldConfigurations(
        new FieldConfiguration("population", "Residents", new NumberFieldFormat(maximumFractionDigits: 0)));
}
```

## Update a field configuration

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:FieldConfigurations#2 hash: f04bf5ef45067af4 -->

```csharp
FieldConfiguration? existing = await featureReduction.GetFieldConfiguration("population");

if (existing is not null)
{
    // GeoBlazor updates the live configuration instead of cloning the array and replacing an index.
    await existing.SetAlias("Residents");
    await existing.SetFieldFormat(new NumberFieldFormat(maximumFractionDigits: 1));
}
```

## Delete a field configuration

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:FieldConfigurations#3 hash: e4c1c44d2b26ea02 -->

```csharp
FieldConfiguration? existing = await featureReduction.GetFieldConfiguration("population");

if (existing is not null)
{
    // ArcGIS splices the entry out of a cloned array; GeoBlazor removes it from the collection.
    await featureReduction.RemoveFromFieldConfigurations(existing);
}
```

## Aggregate fields with statistics

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:Fields#1 hash: 266b08ceef6e9a38 -->

```razor
<FeatureReductionBinning>
    <AggregateField Name="aggregateCount" StatisticType="AggregateStatisticType.Count" />
    <AggregateField Name="SUM_population" OnStatisticField="population"
                    StatisticType="AggregateStatisticType.Sum" />
    <AggregateField Name="AVG_age" OnStatisticField="age"
                    StatisticType="AggregateStatisticType.Avg" />
    <AggregateField Name="AVG_population_density" Alias="Average population density"
                    StatisticType="AggregateStatisticType.Avg"
                    OnStatisticExpression="@(new LayerExpressionInfo(
                        "$feature.population / AreaGeodetic($feature, 'square-miles')",
                        ExpressionInfoReturnType.Number,
                        "population density"))" />
</FeatureReductionBinning>
```

## Label the bins

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:LabelingInfo#1 hash: b5aa9b754dbf7452 -->

```razor
<FeatureReductionBinning LabelsVisible="true">
    <AggregateField Name="aggregateCount" StatisticType="AggregateStatisticType.Count" />
    @* ArcGIS assigns the labelingInfo array; GeoBlazor renders each LabelClass as a child. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.aggregateCount" />
        <TextSymbol Color="@(new MapColor("white"))" HaloColor="@(new MapColor("black"))" HaloSize="1">
            <MapFont Size="12" />
        </TextSymbol>
    </LabelClass>
</FeatureReductionBinning>
```

## Hide the bin labels

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:LabelsVisible#1 hash: 6de08d5b4cd19f78 -->

```csharp
var featureReduction = new FeatureReductionBinning(labelsVisible: true);

// ArcGIS clones the feature reduction to flip labelsVisible because its properties are immutable there;
// GeoBlazor sets the value on the live object and labelingInfo is kept.
await featureReduction.SetLabelsVisible(false);
```

## Turn binning off past a scale

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:MaxScale#1 hash: c7ee8dc9aaca63f2 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/ArcGIS/rest/services/NYC_motor_crashes/FeatureServer/0">
    @* Binning is disabled once the view zooms in past 1:50,000 and returns when it zooms back out. *@
    <FeatureReductionBinning MaxScale="50000" />
</FeatureLayer>
```

## Stop showing popups but keep the template

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:PopupEnabled#1 hash: 17abb0c60c1be6ea -->

```csharp
var featureReduction = new FeatureReductionBinning(popupEnabled: true);

// The template is preserved; only the click and tap popups are turned off.
await featureReduction.SetPopupEnabled(false);
```

## Popup with the bin's feature count

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:PopupTemplate#1 hash: 7ccc27b86ea5a41e -->

```razor
<FeatureReductionBinning>
    <AggregateField Name="aggregateCount" StatisticType="AggregateStatisticType.Count" />
    @* ArcGIS assigns a popupTemplate object; GeoBlazor renders PopupTemplate as a child. *@
    <PopupTemplate StringContent="This bin contains <b>{aggregateCount}</b> features."
                   FieldInfos="@([
                       new FieldInfo("aggregateCount", "Features",
                           Format: new FieldInfoFormat(digitSeparator: true, places: 0))
                   ])" />
</FeatureReductionBinning>
```

## Popup with two text blocks

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:PopupTemplate#2 hash: 12c71674b8941088 -->

```razor
<FeatureReductionBinning>
    <AggregateField Name="avg_temperature" Alias="Average temperature"
                    OnStatisticField="temperature" StatisticType="AggregateStatisticType.Avg" />
    <AggregateField Name="aggregateCount" StatisticType="AggregateStatisticType.Count" />
    @* ArcGIS passes an array of text content objects; GeoBlazor renders each TextContent as a child. *@
    <PopupTemplate FieldInfos="@([
                       new FieldInfo("aggregateCount", "Features",
                           Format: new FieldInfoFormat(digitSeparator: true, places: 0)),
                       new FieldInfo("avg_temperature", "Average temperature",
                           Format: new FieldInfoFormat(places: 1))
                   ])">
        <TextContent Text="This bin contains <b>{aggregateCount}</b> features." />
        <TextContent Text="The average temperature in this bin is <b>{avg_temperature}</b> degrees F." />
    </PopupTemplate>
</FeatureReductionBinning>
```

## Popup with an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:PopupTemplate#3 hash: 1a76577154ac3e79 -->

```razor
<PopupTemplate Title="Power plant summary">
    @* ArcGIS builds an expression content element in code; GeoBlazor renders ExpressionContent as a child. *@
    <ExpressionContent ExpressionInfo="@(new ElementExpressionInfo(
        Expression: "Top(OrderBy(GroupBy($aggregatedFeatures, [{ name: 'Type', expression: 'fuel1' }], [{ name: 'num_features', expression: '1', statistic: 'COUNT' }]), 'num_features DESC'), 5)",
        Title: "Top fuel types"))" />
</PopupTemplate>
```

## Color the bins by their count

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:Renderer#1 hash: 629c41bf5f1417ba -->

```razor
<FeatureReductionBinning>
    @* ArcGIS assigns featureReduction.renderer; GeoBlazor renders the renderer as a child. *@
    <SimpleRenderer>
        <SimpleFillSymbol>
            <Outline Color="@(new MapColor("white"))" Width="0.5" />
        </SimpleFillSymbol>
        <ColorVariable Field="aggregateCount">
            <ColorStop Value="1" Color="@(new MapColor("white"))" />
            <ColorStop Value="1000" Color="@(new MapColor("blue"))" />
        </ColorVariable>
    </SimpleRenderer>
</FeatureReductionBinning>
```

## Turn binning on

<!-- key: dymaptic.GeoBlazor.Components.FeatureReductionBinning#property:Type#1 hash: 67da3da4e19f1b3f -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/ArcGIS/rest/services/NYC_motor_crashes/FeatureServer/0">
    @* ArcGIS sets featureReduction = { type: "binning" }. Rendering FeatureReductionBinning is the
       GeoBlazor equivalent; it fills in Type = FeatureReductionType.Binning itself. *@
    <FeatureReductionBinning />
</FeatureLayer>
```
