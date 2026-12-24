## Unique values by region

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#class:UniqueValueRenderer#1 hash: 52fb80a33291d819 -->

```razor
@* One symbol per region, plus an opacity visual variable for population density. *@
<FeatureLayer Url="http://url.to.service">
    <UniqueValueRenderer Field="REGION">
        <SimpleFillSymbol />
        <UniqueValueInfo Value="North"><SimpleFillSymbol Color="@(new MapColor("blue"))" /></UniqueValueInfo>
        <UniqueValueInfo Value="East"><SimpleFillSymbol Color="@(new MapColor("green"))" /></UniqueValueInfo>
        <UniqueValueInfo Value="South"><SimpleFillSymbol Color="@(new MapColor("red"))" /></UniqueValueInfo>
        <UniqueValueInfo Value="West"><SimpleFillSymbol Color="@(new MapColor("yellow"))" /></UniqueValueInfo>
        <OpacityVariable Field="POPULATION" NormalizationField="SQ_KM">
            <OpacityStop Value="100" Opacity="0.15" />
            <OpacityStop Value="1000" Opacity="0.9" />
        </OpacityVariable>
    </UniqueValueRenderer>
</FeatureLayer>
```

## Add a unique value from arguments

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#parameter:AddUniqueValueInfo.Symbol#1 hash: 65d8ee774276d3e7 -->

```csharp
UniqueValueRenderer renderer = new() { Field = "REGION", DefaultSymbol = new SimpleFillSymbol() };

// Features with the value "North" are drawn blue.
await renderer.AddUniqueValueInfo("North", new SimpleFillSymbol(color: new MapColor("blue")));
```

## Add a unique value from an info object

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#parameter:AddUniqueValueInfo.Symbol#2 hash: ee6a00f2001a9de9 -->

```csharp
// The info object carries the legend label as well as the symbol.
await renderer.AddUniqueValueInfo(new UniqueValueInfo(
    Label: "West region",
    Symbol: new SimpleFillSymbol(color: new MapColor("yellow")),
    Value: new AttributeValue("West")));
```

## Read the value a graphic falls in

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#parameter:GetUniqueValueInfo.Graphic#1 hash: 1a644ce589d7f902 -->

```csharp
// ArcGIS: renderer.getUniqueValueInfo(hitResponse.results[0].graphic), where the graphic comes from view.hitTest.
UniqueValueInfo? info = await renderer.GetUniqueValueInfo(graphic);
```

## Remove a unique value

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#parameter:RemoveUniqueValueInfo.Value#1 hash: 8a90e9bfd8da0f3c -->

```csharp
// Features in the West region fall back to the default symbol and label.
await renderer.RemoveUniqueValueInfo("West");
```

## Field

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:Field#1 hash: a77ef71140c03136 -->

```razor
@* The field holds the values the unique value infos match. *@
<UniqueValueRenderer Field="RANK">
    <UniqueValueInfo Value="1"><SimpleFillSymbol Color="@(new MapColor("red"))" /></UniqueValueInfo>
    <UniqueValueInfo Value="2"><SimpleFillSymbol Color="@(new MapColor("orange"))" /></UniqueValueInfo>
</UniqueValueRenderer>
```

## Two fields

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:Field2#1 hash: 96f3a19777159340 -->

```razor
@* Values combine field and field2; the default delimiter is a comma. *@
<UniqueValueRenderer Field="REGION" Field2="RANK">
    <UniqueValueInfo Value="North, 1"><SimpleFillSymbol Color="@(new MapColor("blue"))" /></UniqueValueInfo>
    <UniqueValueInfo Value="North, 2"><SimpleFillSymbol Color="@(new MapColor("lightblue"))" /></UniqueValueInfo>
</UniqueValueRenderer>
```

## Two fields with groups

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:Field2#2 hash: 47b8c17c0e444a8b -->

```razor
@* Unique value groups add a heading per combination of field and field2 values. *@
<UniqueValueRenderer Field="Obesity_prevalence" Field2="Diabetes_prevalence">
    <UniqueValueGroup Heading="High obesity">
        <UniqueValueClass Label="High obesity; high diabetes" Values="high,high">
            <SimpleFillSymbol Color="@(new MapColor("red"))" />
        </UniqueValueClass>
    </UniqueValueGroup>
</UniqueValueRenderer>
```

## Three fields

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:Field3#1 hash: 4f8bcc6f440a0d12 -->

```razor
@* Values combine all three fields, separated by the field delimiter. *@
<UniqueValueRenderer Field="REGION" Field2="RANK" Field3="TYPE">
    <UniqueValueInfo Value="North, 1, urban"><SimpleFillSymbol Color="@(new MapColor("blue"))" /></UniqueValueInfo>
</UniqueValueRenderer>
```

## Three fields with groups

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:Field3#2 hash: b054773c4806e61b -->

```razor
<UniqueValueRenderer Field="Obesity_prevalence" Field2="Diabetes_prevalence" Field3="Alcohol_use">
    <UniqueValueGroup Heading="High obesity">
        <UniqueValueClass Label="Low obesity; High diabetes; High alcohol"
                          Values="low,high,high">
            <SimpleFillSymbol Color="@(new MapColor("orange"))" />
        </UniqueValueClass>
    </UniqueValueGroup>
</UniqueValueRenderer>
```

## Field delimiter

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:FieldDelimiter#1 hash: c771af4544fa9354 -->

```razor
@* A comma and a space separates the values of each field. *@
<UniqueValueRenderer Field="REGION" Field2="RANK" FieldDelimiter=", ">
    <UniqueValueInfo Value="North, 1"><SimpleFillSymbol Color="@(new MapColor("blue"))" /></UniqueValueInfo>
    <UniqueValueInfo Value="North, 2"><SimpleFillSymbol Color="@(new MapColor("lightblue"))" /></UniqueValueInfo>
</UniqueValueRenderer>
```

## Legend title and order

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:LegendOptions#1 hash: 690687a3f82aee46 -->

```csharp
renderer.LegendOptions = new RendererLegendOptions(
    title: "Classification",
    order: RendererLegendOptionsOrder.DescendingValues);
```

## Unique value groups

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:UniqueValueGroups#1 hash: 0833ce4b7f935691 -->

```razor
@* Groups give the legend headings; classes inside a group carry the symbol and the matching values. *@
<UniqueValueRenderer Field="zonecode">
    <UniqueValueGroup Heading="Commercial">
        <UniqueValueClass Label="C-2 | Community Commercial" Values="C-1,C-2">
            <SimpleFillSymbol Color="@(new MapColor(255, 179, 219))" />
        </UniqueValueClass>
        <UniqueValueClass Label="C-3 | Major Commercial" Values="C-3">
            <SimpleFillSymbol Color="@(new MapColor(255, 0, 0))" />
        </UniqueValueClass>
    </UniqueValueGroup>
    <UniqueValueGroup Heading="Residential">
        <UniqueValueClass Label="R-1 | Low-Density Residential" Values="R-1">
            <SimpleFillSymbol Color="@(new MapColor(255, 255, 224))" />
        </UniqueValueClass>
    </UniqueValueGroup>
</UniqueValueRenderer>
```

## Unique value infos

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:UniqueValueInfos#1 hash: 958efae38b66dee9 -->

```razor
<UniqueValueRenderer Field="zonecode">
    <UniqueValueInfo Value="C-2" Label="C-2 | Community Commercial">
        <SimpleFillSymbol Color="@(new MapColor(255, 179, 219))" />
    </UniqueValueInfo>
    <UniqueValueInfo Value="C-3" Label="C-3 | Major Commercial">
        <SimpleFillSymbol Color="@(new MapColor(255, 0, 0))" />
    </UniqueValueInfo>
</UniqueValueRenderer>
```

## Classify by an expression

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:ValueExpression#1 hash: 71ed3af2d83f99b0 -->

```razor
@* Each unique value info matches one result of the expression: low, moderate or high. *@
<UniqueValueRenderer ValueExpression="When($feature.count &lt; 20, 'low', $feature.count &gt;= 70, 'high', 'moderate')">
    <UniqueValueInfo Value="low"><SimpleFillSymbol Color="@(new MapColor("green"))" /></UniqueValueInfo>
    <UniqueValueInfo Value="moderate"><SimpleFillSymbol Color="@(new MapColor("orange"))" /></UniqueValueInfo>
    <UniqueValueInfo Value="high"><SimpleFillSymbol Color="@(new MapColor("red"))" /></UniqueValueInfo>
</UniqueValueRenderer>
```

## Name the expression

<!-- key: dymaptic.GeoBlazor.Components.Renderers.UniqueValueRenderer#property:ValueExpressionTitle#1 hash: a76d69fd3a848e33 -->

```csharp
renderer.ValueExpression = "IIF($feature.POP > 500000, 'high', 'low')";
renderer.ValueExpressionTitle = "Classification";
```
