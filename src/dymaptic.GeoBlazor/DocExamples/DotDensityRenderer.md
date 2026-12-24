## Dot density by several attributes

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#class:DotDensityRenderer#1 hash: e4686a44812bd273 -->

```razor
@* One dot is 1,000 people when the view scale is 1:1,000,000. Each attribute colors its own dots. *@
<FeatureLayer Url="https://url.to.service">
    <DotDensityRenderer DotValue="1000" ReferenceScale="1000000">
        <AttributeColorInfo Field="ELEMENTARY_SCHOOL" Label="Elementary School" Color="@(new MapColor("red"))" />
        <AttributeColorInfo Field="MIDDLE_SCHOOL" Label="Middle School" Color="@(new MapColor("blue"))" />
        <AttributeColorInfo Field="HIGH_SCHOOL" Label="High School" Color="@(new MapColor("orange"))" />
        <AttributeColorInfo Label="University"
                            ValueExpression="$feature.ASSOCIATES_DEGREE + $feature.BACHELOR_DEGREE + $feature.MASTER_DEGREE + $feature.DOCTORATE_DEGREE"
                            ValueExpressionTitle="People who completed university"
                            Color="@(new MapColor("green"))" />
    </DotDensityRenderer>
</FeatureLayer>
```

## Background color as a CSS name

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:BackgroundColor#1 hash: 4d07fac0f445325e -->

```csharp
DotDensityRenderer renderer = new();

renderer.BackgroundColor = new MapColor("dodgerblue");
```

## Background color as a hex string

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:BackgroundColor#2 hash: 660307a2fd247ff4 -->

```csharp
DotDensityRenderer renderer = new();

renderer.BackgroundColor = new MapColor("#33cc33");
```

## Background color as RGBA values

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:BackgroundColor#3 hash: 9ff7f1f61f20d293 -->

```csharp
DotDensityRenderer renderer = new();

renderer.BackgroundColor = new MapColor(51, 204, 51, 0.3);
```

## Background color from separate values

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:BackgroundColor#4 hash: cf155a5d1e7b4d35 -->

```csharp
DotDensityRenderer renderer = new();

// ArcGIS takes an object with r, g, b and a. GeoBlazor takes the same numbers in order.
renderer.BackgroundColor = new MapColor(51, 51, 204, 0.7);
```

## One dot per hundred people at any scale

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:DotValue#1 hash: 153a1e00b0e547e9 -->

```csharp
DotDensityRenderer renderer = new();

// Without a reference scale the dot value holds at every scale.
renderer.DotValue = 100;
renderer.LegendOptions = new DotDensityLegendOptions(Unit: "people");
```

## One dot per hundred people at one scale

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:DotValue#2 hash: 36aa93c5329b30b6 -->

```csharp
DotDensityRenderer renderer = new();

// With a reference scale the dot value is recalculated as the map scale changes.
renderer.DotValue = 100;
renderer.LegendOptions = new DotDensityLegendOptions(Unit: "people");
renderer.ReferenceScale = 500000;
```

## Legend unit

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:LegendOptions#1 hash: a8bd0b05ac3c47ec -->

```csharp
DotDensityRenderer renderer = new();

// The legend reads "1 dot = 50 cows".
renderer.DotValue = 50;
renderer.LegendOptions = new DotDensityLegendOptions(Unit: "cows");
```

## Remove the outline

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:Outline#1 hash: 748ea592e6812681 -->

```csharp
DotDensityRenderer renderer = new();

// A null outline drops the renderer's default.
renderer.Outline = null;
```

## A thin, transparent outline

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:Outline#2 hash: 45bc19f0b56259f0 -->

```csharp
DotDensityRenderer renderer = new();

renderer.Outline = new SimpleLineSymbol(color: new MapColor(128, 128, 128, 0.2), width: 0.5);
```

## Disable the outline

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:Outline#3 hash: f4555a1fb586fc23 -->

```csharp
DotDensityRenderer renderer = new();

// A null outline drops the renderer's default.
renderer.Outline = null;
```

## Scale the dot value by reference scale

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:ReferenceScale#1 hash: 517166f659a8efd9 -->

```csharp
DotDensityRenderer renderer = new();

// One dot is 100 people at 1:500,000, so at 1:250,000 the renderer recalculates it to 50.
renderer.DotValue = 100;
renderer.ReferenceScale = 500000;
```

## Dot size by view scale

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DotDensityRenderer#property:VisualVariables#1 hash: bb7a0ab14e8dd73a -->

```razor
@* A size visual variable with target "outline" drives the dot size from the view's scale. *@
<DotDensityRenderer>
    <SizeVariable Target="Outline" ValueExpression="$view.scale">
        <SizeStop Value="1881217" Size="1.5" />
        <SizeStop Value="5878804" Size="0.75" />
        <SizeStop Value="23515218" Size="0.375" />
        <SizeStop Value="47030436" Size="0" />
    </SizeVariable>
</DotDensityRenderer>
```
