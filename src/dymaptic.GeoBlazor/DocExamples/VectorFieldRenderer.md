## Vector field renderer

<!-- key: dymaptic.GeoBlazor.Components.Renderers.VectorFieldRenderer#class:VectorFieldRenderer#1 hash: 6b0c7c8bc1ca9812 -->

```razor
@* A Beaufort point symbol in knots, one symbol per 10 by 10 pixels, sized by magnitude and
   rotated by direction. *@
<VectorFieldRenderer Style="BeaufortKn" FlowRepresentation="FlowFrom" SymbolTileSize="10">
    <SizeVariable Field="Magnitude" MinDataValue="0.04" MaxDataValue="32" MinSize="8px" MaxSize="100px" />
    <RotationVariable Field="Direction" RotationType="Geographic" />
</VectorFieldRenderer>
```

## Visual variables

<!-- key: dymaptic.GeoBlazor.Components.Renderers.VectorFieldRenderer#property:VisualVariables#1 hash: 5ed5a9b2a670f81b -->

```csharp
VectorFieldRenderer renderer = new()
{
    Style = VectorFieldStyles.BeaufortKn,
    FlowRepresentation = RendererFlowRepresentation.FlowFrom,
    SymbolTileSize = 10
};

renderer.VisualVariables =
[
    new SizeVariable
    {
        Field = "Magnitude",
        MinDataValue = 0.04,
        MaxDataValue = 32,
        MinSize = "8px",
        MaxSize = "100px"
    },
    new RotationVariable { Field = "Direction", RotationType = RotationType.Geographic }
];
```
