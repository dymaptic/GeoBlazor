## Primitive override driven by an expression

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#class:CIMSymbol#1 hash: f827c6b9b24253c4 -->

```csharp
// primitiveName ties the override to the symbol layer it restyles, in both directions.
CIMSymbol symbol = new()
{
    Data = new CIMSymbolReference
    {
        PrimitiveOverrides =
        [
            new CIMPrimitiveOverride(
                primitiveName: "symbol-layer-1",
                propertyName: "Color",
                valueExpressionInfo: new CIMExpressionInfo(
                    Expression: "IIF($feature.DailyTraffic > 10000, 'rgba(255,0,0,1)', 'rgba(255,165,0,1)')",
                    ReturnType: CIMExpressionReturnType.Default))
        ],
        Symbol = new CIMLineSymbol
        {
            SymbolLayers =
            [
                new CIMSolidStroke(primitiveName: "symbol-layer-1", enable: true, width: 2,
                    color: [0, 0, 0, 255])
            ]
        }
    }
};
```

## Global animation on the symbol

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#class:CIMSymbol#2 hash: 299af0bbd17f890a -->

```csharp
// An animation set on the symbol itself applies to every layer of the symbol.
CIMPointSymbol pointSymbol = new()
{
    Animations = [new CIMSymbolAnimationSize(toSize: 24)],
    SymbolLayers = [new CIMVectorMarker(enable: true)]
};

CIMSymbol symbol = new() { Data = new CIMSymbolReference { Symbol = pointSymbol } };
```

## Animation on a single symbol layer

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#class:CIMSymbol#3 hash: 62d11c135292082a -->

```csharp
// An animation set on a symbol layer applies to that layer only.
CIMVectorMarker markerLayer = new()
{
    Enable = true,
    Animations = [new CIMSymbolAnimationScale(scaleFactor: 2)]
};

CIMSymbol symbol = new()
{
    Data = new CIMSymbolReference
    {
        Symbol = new CIMPointSymbol { SymbolLayers = [markerLayer] }
    }
};
```

## Color as a CSS name

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#property:Color#1 hash: d82af21d2c66fc21 -->

```razor
@* A CSS color name is wrapped in MapColor. *@
<SimpleFillSymbol Color="@(new MapColor("dodgerblue"))" />
```

## Color as a hex string

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#property:Color#2 hash: 5d223f06ba3340fb -->

```razor
@* Hex values keep their # prefix. *@
<SimpleMarkerSymbol Color="@(new MapColor("#33cc33"))" />
```

## Color as RGBA values

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#property:Color#3 hash: f6be4bd20fd673fd -->

```razor
@* Three or four numbers in R, G, B order, then alpha from 0 to 1. *@
<SimpleFillSymbol Color="@(new MapColor(51, 204, 51, 0.3))" />
```

## Color from separate values

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#property:Color#4 hash: ddcbfb4d61f3a038 -->

```razor
@* ArcGIS takes an object with r, g, b and a. GeoBlazor takes the same numbers in order. *@
<SimpleFillSymbol Color="@(new MapColor(51, 51, 204, 0.7))" />
```

## Scale bounds and a size override

<!-- key: dymaptic.GeoBlazor.Components.Symbols.CIMSymbol#property:Data#1 hash: 9c885ba790d4520e -->

```razor
@* minScale and maxScale keep the symbol in view only at certain scales. *@
<CIMSymbol>
    <CIMSymbolReference MinScale="750000" MaxScale="80000">
        <CIMPrimitiveOverride PrimitiveName="symbol-layer-1"
                              PropertyName="Size"
                              ValueExpressionInfo="@(new CIMExpressionInfo(Expression: "$feature.SIZE", Title: "Size override"))" />
        <CIMLineSymbol>
            <CIMSolidStroke PrimitiveName="symbol-layer-1" Enable="true" />
        </CIMLineSymbol>
    </CIMSymbolReference>
</CIMSymbol>
```
