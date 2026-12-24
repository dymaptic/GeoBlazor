## Flow renderer

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#class:FlowRenderer#1 hash: 72e1930e5b4fb675 -->

```csharp
FlowRenderer renderer = new()
{
    Density = 1,
    Color = new MapColor(50, 120, 240),
    FlowSpeed = 10,

    // A Dimension accepts a number of points or a string with a unit.
    TrailWidth = "2px"
};
```

## Legend title and order

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:LegendOptions#1 hash: 38431bf015729d08 -->

```csharp
renderer.LegendOptions = new RendererLegendOptions(
    title: "Wind speed",
    order: RendererLegendOptionsOrder.DescendingValues);
```

## Longest path in points

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:MaxPathLength#1 hash: 17d2cc3f1ce1d984 -->

```csharp
// MaxPathLength is a number of points.
renderer.MaxPathLength = 100;
```

## Longest path in pixels

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:MaxPathLength#2 hash: df10212a14b1bb15 -->

```csharp
// GeoBlazor's MaxPathLength is a plain number of points, so a pixel length is converted: 200px is 150pt.
renderer.MaxPathLength = 150;
```

## Longest path in points as a value

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:MaxPathLength#3 hash: 1c4a4ed3a979474b -->

```csharp
renderer.MaxPathLength = 100;
```

## Trail width in points

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:TrailWidth#1 hash: 82ef84b5699daa8b -->

```csharp
renderer.TrailWidth = 4;
```

## Trail width in pixels

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:TrailWidth#2 hash: 58cc01b69e71d38f -->

```csharp
// A Dimension string carries its unit; without one, points are assumed.
renderer.TrailWidth = "2px";
```

## Trail width in points as a value

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:TrailWidth#3 hash: da8a515db05db983 -->

```csharp
renderer.TrailWidth = "4pt";
```

## Color and opacity by magnitude

<!-- key: dymaptic.GeoBlazor.Components.Renderers.FlowRenderer#property:VisualVariables#1 hash: 22b0a658d8c73d1a -->

```razor
<FlowRenderer>
    <ColorVariable Field="Magnitude">
        <ColorStop Value="3" Color="@(new MapColor("#0080ff"))" />
        <ColorStop Value="15" Color="@(new MapColor("#00ff00"))" />
    </ColorVariable>
    <OpacityVariable Field="Magnitude">
        <OpacityStop Value="1" Opacity="0.5" />
        <OpacityStop Value="8" Opacity="1" />
    </OpacityVariable>
</FlowRenderer>
```
