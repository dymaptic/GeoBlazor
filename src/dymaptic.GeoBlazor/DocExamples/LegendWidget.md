## Card style layout

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:CardStyleLayout#2 hash: 189b0a30a0434224 -->

```razor
@* ArcGIS: legendStyle = "card" and cardStyleLayout = "stack". *@
<LegendWidget LegendStyle="LegendStyleType.Card" CardStyleLayout="CardLayout.Stack" />
```

## Card style layout as attributes

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:CardStyleLayout#1 hash: 474b9e151bc7c6f0 -->

```razor
<LegendWidget LegendStyle="LegendStyleType.Card" CardStyleLayout="CardLayout.Stack" />
```

## Card style through the style object

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:LegendStyle#1 hash: d0143b2c677f4c31 -->

```razor
@* ArcGIS: legendStyle = { type: "card", layout: "stack" }. In GeoBlazor the style is split into the
   widget's LegendStyle and a nested LegendStyle component for the layout. *@
<LegendWidget LegendStyle="LegendStyleType.Card">
    <LegendStyle Layout="LegendStyleLayout.Stack" />
</LegendWidget>
```

## Hide layers that are not in the current view

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:HideLayersNotInCurrentView#2 hash: 2d1affda018ba0de -->

```razor
<LegendWidget HideLayersNotInCurrentView="true" />
```

## Hide layers that are not in the current view as an attribute

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:HideLayersNotInCurrentView#1 hash: 9f14bc1c1d187b54 -->

```razor
<LegendWidget HideLayersNotInCurrentView="true" />
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:HeadingLevel#2 hash: 33f5d416126983ba -->

```razor
<LegendWidget HeadingLevel="HeadingLevel.H2" />
```

## Heading level as an attribute

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:HeadingLevel#1 hash: 7f1bcf3acd8abdcc -->

```razor
<LegendWidget HeadingLevel="HeadingLevel.H2" />
```

## Ignore layer visibility

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:IgnoreLayerVisibility#2 hash: 411a633a77fd6025 -->

```razor
@* The legend then lists every layer, whether or not it is switched on. *@
<LegendWidget IgnoreLayerVisibility="true" />
```

## Ignore layer visibility as an attribute

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:IgnoreLayerVisibility#1 hash: e573597c4e9abaf8 -->

```razor
<LegendWidget IgnoreLayerVisibility="true" />
```

## Legend for one sublayer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:LayerInfos#1 hash: 522a26b5358520b1 -->

```razor
@* ArcGIS: layerInfos = [{ layer, sublayerIds }]. GeoBlazor names the layer by its Id and the sublayers
   by their ids. *@
<LegendWidget>
    <LegendLayerInfos LayerId="@subtypeGroupLayer.Id" SublayerIds="@([subtypeSublayerId])" />
</LegendWidget>
```

## Legend for a basemap layer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:BasemapLegendVisible#1 hash: 56120567951ac202 -->

```razor
@* A basemap layer appears in the legend only when BasemapLegendVisible is on and the layer is named in
   the layer infos. *@
<LegendWidget BasemapLegendVisible="true">
    <LegendLayerInfos LayerId="@basemapLayer.Id" />
</LegendWidget>
```

## Respect the layer definition expression

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:RespectLayerDefinitionExpression#1 hash: ac3db354297506d2 -->

```razor
<LegendWidget RespectLayerDefinitionExpression="true" />
```

## Respect the layer definition expression as a property

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LegendWidget#property:RespectLayerDefinitionExpression#2 hash: ec8c7e1550d14595 -->

```csharp
// The legend then shows only the features the layer's definition expression allows.
legend.RespectLayerDefinitionExpression = true;
```
