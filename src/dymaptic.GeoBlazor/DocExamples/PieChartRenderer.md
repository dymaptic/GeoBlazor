## Pie chart by several attributes

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#class:PieChartRenderer#1 hash: e5c4a013c9a09a03 -->

```razor
@* Each attribute becomes one slice, coloured by its own entry. *@
<PieChartRenderer>
    <AttributeColorInfo Field="ELEMENTARY_SCHOOL" Label="Elementary School" Color="@(new MapColor("red"))" />
    <AttributeColorInfo Field="MIDDLE_SCHOOL" Label="Middle School" Color="@(new MapColor("blue"))" />
    <AttributeColorInfo Field="HIGH_SCHOOL" Label="High School" Color="@(new MapColor("orange"))" />
    <AttributeColorInfo Label="University"
                        ValueExpression="$feature.ASSOCIATES_DEGREE + $feature.BACHELOR_DEGREE + $feature.MASTER_DEGREE + $feature.DOCTORATE_DEGREE"
                        ValueExpressionTitle="People who completed university"
                        Color="@(new MapColor("green"))" />
</PieChartRenderer>
```

## Attributes as a collection

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:Attributes#1 hash: 871725890c128ca0 -->

```csharp
PieChartRenderer renderer = new();

renderer.Attributes =
[
    new AttributeColorInfo(field: "English", label: "English speakers", color: new MapColor("red")),
    new AttributeColorInfo(field: "Spanish", label: "Spanish speakers", color: new MapColor("blue")),
    new AttributeColorInfo(field: "Other", label: "All other languages", color: new MapColor("brown"))
];
```

## Fill behind the pies

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:BackgroundFillSymbol#1 hash: 4b7fb02af049c4f6 -->

```csharp
renderer.BackgroundFillSymbol = new SimpleFillSymbol(
    outline: new Outline(color: new MapColor(255, 255, 255, 0.3), width: 1),
    color: new MapColor(51, 204, 51, 0.3));
```

## Legend title

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:LegendOptions#1 hash: b33c65cdd57f5511 -->

```csharp
// GeoBlazor's PieChartLegendOptions carries the title; the ArcGIS order setting has no counterpart there.
renderer.LegendOptions = new PieChartLegendOptions { Title = "Population by educational attainment" };
```

## Group the small slices

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:OthersCategory#1 hash: b2c5852711930f96 -->

```csharp
// Every category under 4 percent of the total joins one gray "others" slice.
renderer.OthersCategory = new PieChartOthersCategory
{
    Color = new MapColor("gray"),
    Threshold = 0.04
};
```

## Outline

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:Outline#1 hash: 58b5a21016fe3a64 -->

```csharp
renderer.Outline = new Outline(color: new MapColor("black"), width: 0.5);
```

## Size in points

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:Size#1 hash: 7e30c66b0c6d56cf -->

```razor
<PieChartRenderer Size="14" />
```

## Size in pixels

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:Size#2 hash: 791b34add00f1f09 -->

```razor
<PieChartRenderer Size="20px" />
```

## Size in points as a value

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:Size#3 hash: 0a3314ec1907609c -->

```razor
<PieChartRenderer Size="14pt" />
```

## Size the pies by total population

<!-- key: dymaptic.GeoBlazor.Components.Renderers.PieChartRenderer#property:VisualVariables#1 hash: 9a7f1234e6e84bce -->

```razor
@* The size variable scales each pie by the sum of the three category fields. *@
<PieChartRenderer>
    <SizeVariable ValueExpression="$feature.category1 + $feature.category2 + $feature.category3"
                  ValueExpressionTitle="Total population"
                  MinSize="20" MaxSize="72"
                  MinDataValue="100" MaxDataValue="1000000" />
</PieChartRenderer>
```
