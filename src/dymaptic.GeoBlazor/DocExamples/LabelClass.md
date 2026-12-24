## Label class on a feature layer

<!-- key: dymaptic.GeoBlazor.Components.LabelClass#class:LabelClass#1 hash: 365f9220519f12f2 -->

```razor
@* ArcGIS autocasts every nested object into a LabelClass with a text symbol and a font.
   GeoBlazor nests the same pieces as components. *@
<FeatureLayer>
    <PortalItem PortalItemId="7f0bfc7bf67a407d8efebf584f6d956d" />
    <LabelClass Where="Conference = 'AFC'"
                LabelPlacement="LabelPlacement.AboveRight"
                MaxScale="0"
                MinScale="25000000">
        <TextSymbol Color="@(new MapColor("white"))"
                    HaloColor="@(new MapColor("blue"))"
                    HaloSize="@(new Dimension(1))">
            <MapFont Family="Ubuntu Mono" Size="@(new Dimension(14))" Weight="FontWeight.Bold" />
        </TextSymbol>
        <LabelExpressionInfo Expression="$feature.Team + TextFormatting.NewLine + $feature.Division" />
    </LabelClass>
</FeatureLayer>
```

## Turn off label deconfliction

<!-- key: dymaptic.GeoBlazor.Components.LabelClass#property:DeconflictionStrategy#1 hash: f6c824670ea16f3d -->

```csharp
// ArcGIS: labelClass.deconflictionStrategy = "none", so overlapping labels still draw.
await labelClass.SetDeconflictionStrategy(LabelClassDeconflictionStrategy.None);
```

## Arcade label expression on a label class

<!-- key: dymaptic.GeoBlazor.Components.LabelClass#property:LabelExpression#1 hash: 93aaa8447c902487 -->

```csharp
// ArcGIS: labelClass.labelExpression = '[COUNTY_NAME] CONCAT " County, " CONCAT [STATE_NAME]'.
await labelClass.SetLabelExpression("[COUNTY_NAME] CONCAT \" County, \" CONCAT [STATE_NAME]");
```

## Label expression info

<!-- key: dymaptic.GeoBlazor.Components.LabelClass#property:LabelExpressionInfo#1 hash: 071f9ce1d25990b2 -->

```csharp
// ArcGIS: labelClass.labelExpressionInfo = { expression: "…" }. GeoBlazor takes the same
// expression in a LabelExpressionInfo object, which has an awaited setter.
await labelClass.SetLabelExpressionInfo(new LabelExpressionInfo(
    "$feature.COUNTY_NAME + ' County, ' + $feature.STATE_NAME"));
```

## Repeat a label along a line

<!-- key: dymaptic.GeoBlazor.Components.LabelClass#property:RepeatLabelDistance#1 hash: a1bf677bb653808a -->

```csharp
// ArcGIS: repeatLabel: true with repeatDistanceLabel: 100.
var labelClass = new LabelClass(
    repeatLabel: true,
    repeatLabelDistance: new Dimension(100),
    labelPlacement: LabelPlacement.CenterAlong,
    labelExpressionInfo: new LabelExpressionInfo("$feature.rte_num1"),
    symbol: new TextSymbol(
        color: new MapColor("white"),
        font: new MapFont(family: "Orbitron", size: new Dimension(12), weight: FontWeight.Bold)));
```

## The default label symbol, made explicit

<!-- key: dymaptic.GeoBlazor.Components.LabelClass#property:Symbol#1 hash: ffcab2b9c2d0e767 -->

```csharp
// GeoBlazor leaves the symbol null until you set one; this is the text symbol ArcGIS uses by default.
await labelClass.SetSymbol(new TextSymbol(
    color: new MapColor(255, 255, 255, 255),
    haloColor: new MapColor(0, 0, 0, 255),
    haloSize: new Dimension(1),
    font: new MapFont(family: "Arial Unicode MS", size: new Dimension(10), weight: FontWeight.Bold)));
```
