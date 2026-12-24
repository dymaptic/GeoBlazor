## Heatmap from a field

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#class:HeatmapRenderer#1 hash: 144a2f6a8ab6940e -->

```razor
@* colorStops run from the lowest ratio to the highest. *@
<HeatmapRenderer Field="crime_count" MinDensity="0" MaxDensity="500" Radius="10">
    <HeatmapColorStop Ratio="0" Color="@(new MapColor("rgba(255, 255, 255, 0)"))" />
    <HeatmapColorStop Ratio="0.2" Color="@(new MapColor("rgba(255, 255, 255, 1)"))" />
    <HeatmapColorStop Ratio="0.5" Color="@(new MapColor("rgba(255, 140, 0, 1)"))" />
    <HeatmapColorStop Ratio="0.8" Color="@(new MapColor("rgba(255, 140, 0, 1)"))" />
    <HeatmapColorStop Ratio="1" Color="@(new MapColor("rgba(255, 0, 0, 1)"))" />
</HeatmapRenderer>
```

## Color stops

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:ColorStops#1 hash: db80f50713a0a1e2 -->

```csharp
HeatmapRenderer renderer = new();

renderer.ColorStops =
[
    new HeatmapColorStop(color: new MapColor("rgba(255, 140, 0, 0)"), ratio: 0),
    new HeatmapColorStop(color: new MapColor("rgba(255, 140, 0, 1)"), ratio: 0.75),
    new HeatmapColorStop(color: new MapColor("rgba(255, 0, 0, 1)"), ratio: 0.9)
];
```

## Legend labels

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:LegendOptions#1 hash: 101b2ecf7c4d6433 -->

```csharp
renderer.LegendOptions = new HeatmapLegendOptions(
    Title: "Car crashes",
    MinLabel: "Few crashes",
    MaxLabel: "Frequent crashes");
```

## Radius in points

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:Radius#1 hash: 9fa53fa2bbfc8c73 -->

```csharp
// Radius is a number of points.
renderer.Radius = 14;
```

## Radius in pixels

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:Radius#2 hash: 1128f39a4238e31b -->

```csharp
// GeoBlazor's Radius is a plain number of points, so a pixel radius is converted: 20px is 15pt.
renderer.Radius = 15;
```

## Radius in points as a value

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:Radius#3 hash: d2403ca36a8a704f -->

```csharp
renderer.Radius = 14;
```

## Lock the heatmap to the current scale

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:ReferenceScale#1 hash: 772f7564d70c4694 -->

```csharp
// ArcGIS reads view.scale. GeoBlazor reads it asynchronously.
double? viewScale = await view.GetScale();

// The heatmap surface no longer changes as the user zooms.
renderer.ReferenceScale = viewScale;
```

## Heatmap from an expression

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:ValueExpression#1 hash: 7db6fb889341fd7e -->

```csharp
// Voter turnout as a percentage, which drives the heatmap density.
renderer.ValueExpression = "( $feature.TOT_VOTES / $feature.REG_VOTERS ) * 100";
```

## Name the heatmap expression

<!-- key: dymaptic.GeoBlazor.Components.Renderers.HeatmapRenderer#property:ValueExpressionTitle#1 hash: 958b17454e1e1f3a -->

```csharp
renderer.ValueExpression = "($feature.POP / $feature.SQ_MI) * 100";
renderer.ValueExpressionTitle = "Population per square mile";
```
