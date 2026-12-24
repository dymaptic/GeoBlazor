## Linear size interpolation

<!-- key: dymaptic.GeoBlazor.Components.SizeVariable#class:SizeVariable#1 hash: 8cf61a05dcac430f -->

```razor
@* Features with WIND_SPEED of 0 render at 8pts, WIND_SPEED of 60 at 40pts, 
   values between are interpolated linearly *@
<SimpleRenderer>
    <SizeVariable Field="WIND_SPEED"
                  MinDataValue="0"
                  MaxDataValue="60"
                  MinSize="@(new Dimension(8))"
                  MaxSize="@(new Dimension(40))" />
</SimpleRenderer>
```

## Size with normalization and stops

<!-- key: dymaptic.GeoBlazor.Components.SizeVariable#class:SizeVariable#2 hash: 5f04b0f17d7d63d1 -->

```razor
@* Size based on POP_POVERTY / TOTPOP_CY ratio with labeled stops *@
<SimpleRenderer>
    <SizeVariable Field="POP_POVERTY"
                  NormalizationField="TOTPOP_CY">
        <SizeVariableLegendOptions Title="% population in poverty by county" />
        <SizeStop Value="0.15" Size="@(new Dimension(4))" Label="&lt;15%" />
        <SizeStop Value="0.25" Size="@(new Dimension(12))" Label="25%" />
        <SizeStop Value="0.35" Size="@(new Dimension(24))" Label="&gt;35%" />
    </SizeVariable>
</SimpleRenderer>
```

## Scale-dependent outline width

<!-- key: dymaptic.GeoBlazor.Components.SizeVariable#class:SizeVariable#3 hash: 75c6def3e3de3b64 -->

```razor
@* Outline width changes with view scale - shrinks as user zooms out, grows as user zooms in *@
<SimpleRenderer>
    <SizeVariable ValueExpression="$view.scale"
                  Target="@SizeVariableTarget.Outline">
        <SizeStop Size="@(new Dimension(2))" Value="1155581.108577" />
        <SizeStop Size="@(new Dimension(1))" Value="9244648.868618" />
        <SizeStop Size="@(new Dimension(0.5))" Value="73957190.948944" />
        <SizeStop Size="@(new Dimension(0))" Value="591657527.591555" />
    </SizeVariable>
</SimpleRenderer>
```

## Scale-dependent proportional symbols

<!-- key: dymaptic.GeoBlazor.Components.SizeVariable#class:SizeVariable#4 hash: d292a5376649fc9b -->

```csharp
// Proportional symbols based on poverty rate that scale with view zoom level.
// At scale 1:15,886,548: 15% poverty = 3pts, 45% poverty = 32pts
// At scale 1:1,128: 15% poverty = 12pts, 45% poverty = 60pts
var sizeVariable = new SizeVariable(
    field: null,
    valueExpression: "( $feature.POP_POVERTY / $feature.TOTPOP_CY ) * 100",
    minDataValue: 15,
    maxDataValue: 45,
    legendOptions: new SizeVariableLegendOptions { Title = "% population living in poverty" }
)
{
    MinSizeVariable = new SizeVariable(
        field: null,
        valueExpression: "$view.scale",
        stops: new[]
        {
            new SizeStop(value: 1128, size: new Dimension(12)),
            new SizeStop(value: 36111, size: new Dimension(8)),
            new SizeStop(value: 43334, size: new Dimension(5)),
            new SizeStop(value: 15886548, size: new Dimension(3))
        }
    ),
    MaxSizeVariable = new SizeVariable(
        field: null,
        valueExpression: "$view.scale",
        stops: new[]
        {
            new SizeStop(value: 1128, size: new Dimension(60)),
            new SizeStop(value: 36111, size: new Dimension(50)),
            new SizeStop(value: 43334, size: new Dimension(37.5)),
            new SizeStop(value: 15886548, size: new Dimension(32))
        }
    )
};
```

## 3D tree sizing

<!-- key: dymaptic.GeoBlazor.Components.SizeVariable#class:SizeVariable#5 hash: ebc5d852d33684c9 -->

```razor
@* Features rendered with separate height, width, and depth dimensions *@
<SimpleRenderer>
    <SizeVariable Axis="@VisualAxis.Height"
                  Field="Height"
                  ValueUnit="@VisualValueUnit.Feet" />
    <SizeVariable Axis="@VisualAxis.Width"
                  Field="Width_EW"
                  ValueUnit="@VisualValueUnit.Feet" />
    <SizeVariable Axis="@VisualAxis.Depth"
                  Field="Width_NS"
                  ValueUnit="@VisualValueUnit.Feet" />
</SimpleRenderer>
```

## Flip sizes

<!-- key: dymaptic.GeoBlazor.Components.SizeVariable#method:FlipSizes#1 hash: bf9df663c634c971 -->

```csharp
// Flips the size ramp - swaps min and max sizes
var renderer = layer.Renderer.Clone();
var sizeVariable = renderer.VisualVariables[0] as SizeVariable;
await sizeVariable.FlipSizes();
await layer.SetRenderer(renderer);
```
