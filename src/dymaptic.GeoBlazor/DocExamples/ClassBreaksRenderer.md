## Class breaks with 3D cone symbols

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#class:ClassBreaksRenderer#1 hash: 6e542d9ddac99b14 -->

```razor
@* ArcGIS builds the renderer in code and calls addClassBreakInfo for each range.
   GeoBlazor nests each class break as markup inside the renderer. *@
<FeatureLayer Url="https://url.to.service">
    <ClassBreaksRenderer Field="MAGNITUDE">
        <ClassBreakInfo MinValue="0" MaxValue="4" Label="Magnitude 0 - 4">
            <PointSymbol3D>
                <ObjectSymbol3DLayer Height="200000" Width="50000"
                                     Resource="@(new ObjectSymbol3DLayerResource(primitive: ObjectSymbol3DLayerPrimitiveType.Cone))">
                    <Symbol3DMaterial Color="@(new MapColor(0, 169, 230))" />
                </ObjectSymbol3DLayer>
            </PointSymbol3D>
        </ClassBreakInfo>
        <ClassBreakInfo MinValue="4.1" MaxValue="7" Label="Magnitude 4.1 - 7">
            <PointSymbol3D>
                <ObjectSymbol3DLayer Height="800000" Width="90000"
                                     Resource="@(new ObjectSymbol3DLayerResource(primitive: ObjectSymbol3DLayerPrimitiveType.Cone))">
                    <Symbol3DMaterial Color="@(new MapColor(230, 230, 0))" />
                </ObjectSymbol3DLayer>
            </PointSymbol3D>
        </ClassBreakInfo>
        <ClassBreakInfo MinValue="7.1" MaxValue="10" Label="Magnitude 7.1 - 10">
            <PointSymbol3D>
                <ObjectSymbol3DLayer Height="3200000" Width="130000"
                                     Resource="@(new ObjectSymbol3DLayerResource(primitive: ObjectSymbol3DLayerPrimitiveType.Cone))">
                    <Symbol3DMaterial Color="@(new MapColor(230, 0, 0))" />
                </ObjectSymbol3DLayer>
            </PointSymbol3D>
        </ClassBreakInfo>
    </ClassBreaksRenderer>
</FeatureLayer>
```

## Add a break from an info object

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#parameter:AddClassBreakInfo.Symbol#1 hash: 0d9e4619ad7e1c90 -->

```csharp
ClassBreaksRenderer renderer = new();

// The ClassBreakInfo overload takes the whole break as one object.
await renderer.AddClassBreakInfo(new ClassBreakInfo(minValue: 0, maxValue: 2, symbol: symbol1));
```

## Add a break from its numbers

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#parameter:AddClassBreakInfo.Symbol#2 hash: da82d034893722a4 -->

```csharp
// Features with values between 2 and 4 are drawn with symbol2.
await renderer.AddClassBreakInfo(2, 4, symbol2);
```

## Read the break a graphic falls in

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#parameter:GetClassBreakInfo.Graphic#1 hash: 7a74dbc92f516ea6 -->

```csharp
// ArcGIS: renderer.getClassBreakInfo(hitResponse.results[0].graphic), where the graphic comes from view.hitTest.
ClassBreakInfo? classBreak = await renderer.GetClassBreakInfo(graphic);
```

## Remove a break

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#parameter:RemoveClassBreakInfo.Max#1 hash: caedffe973c1e2f5 -->

```csharp
// Removes the break defined for values between 2 and 4.
await renderer.RemoveClassBreakInfo(2, 4);
```

## Fill behind marker symbols

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#property:BackgroundFillSymbol#1 hash: c30886ec67605f07 -->

```csharp
ClassBreaksRenderer renderer = new();

// The fill is only necessary when polygon data is drawn with marker symbols.
renderer.BackgroundFillSymbol = new SimpleFillSymbol(new Outline(color: new MapColor("gray"), width: 1));
```

## Breaks as a collection

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#property:ClassBreakInfos#1 hash: ba111ccd3eea65f9 -->

```csharp
ClassBreaksRenderer renderer = new();

// ArcGIS: the classBreakInfos array with minValue, maxValue, symbol and label per entry.
renderer.ClassBreakInfos =
[
    new ClassBreakInfo(minValue: 0, maxValue: 200000, symbol: sym1, label: "fewer than 200,000 acres"),
    new ClassBreakInfo(minValue: 200001, maxValue: 500000, symbol: sym2, label: "200,000 - 500,000 acres"),
    new ClassBreakInfo(minValue: 500001, maxValue: 750000, symbol: sym3, label: "more than 500,000 acres")
];
```

## Break the values by field

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#property:Field#1 hash: ffb2ed59326cfab3 -->

```razor
@* Values returned by Field decide which break a feature falls in. *@
<ClassBreaksRenderer Field="totalAcres">
    <ClassBreakInfo MinValue="0" MaxValue="200000" Label="fewer than 200,000 acres" />
    <ClassBreakInfo MinValue="200001" MaxValue="500000" Label="200,000 - 500,000 acres" />
</ClassBreaksRenderer>
```

## Legend title and order

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#property:LegendOptions#1 hash: f9be57889a215484 -->

```csharp
ClassBreaksRenderer renderer = new();

renderer.LegendOptions = new RendererLegendOptions(
    title: "Population density",
    order: RendererLegendOptionsOrder.DescendingValues);
```

## Break the values by an expression

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#property:ValueExpression#1 hash: 1948ed58bd4f7b91 -->

```csharp
ClassBreaksRenderer renderer = new();

// Voter turnout as a percentage, so the breaks below are 0-20, 20-40, 40-60, 60-80 and 80-100.
renderer.ValueExpression = "( $feature.TOT_VOTES / $feature.REG_VOTERS ) * 100";
```

## Name the expression

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#property:ValueExpressionTitle#1 hash: c33cdd5fec7de56c -->

```csharp
ClassBreaksRenderer renderer = new();

renderer.ValueExpression = "$feature.POP / $feature.SQ_MI * 100";
renderer.ValueExpressionTitle = "Population per square mile";
```

## Size symbols by a second attribute

<!-- key: dymaptic.GeoBlazor.Components.Renderers.ClassBreaksRenderer#property:VisualVariables#1 hash: 4581637f5835ca45 -->

```razor
@* A size visual variable on top of the breaks: bigger symbols where more people live in poverty.
   GeoBlazor's SizeVariable has no legendOptions, so the legend title is set on the renderer instead. *@
<ClassBreaksRenderer Field="POP_POVERTY" LegendOptions="@(new RendererLegendOptions(title: "% population in poverty by county"))">
    <SizeVariable Field="POP_POVERTY" NormalizationField="TOTPOP_CY">
        <SizeStop Value="0.15" Size="4" Label="<15%" />
        <SizeStop Value="0.25" Size="12" Label="25%" />
        <SizeStop Value="0.35" Size="24" Label=">35%" />
    </SizeVariable>
</ClassBreaksRenderer>
```
