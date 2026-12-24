## Slice a multidimensional image service

<!-- key: dymaptic.GeoBlazor.Components.DimensionalDefinition#class:DimensionalDefinition#1 hash: f12e4c968c1faa54 -->

```csharp
// ArcGIS pushes one definition onto an array and assigns it to mosaicRule.multidimensionalDefinition.
// GeoBlazor takes the same collection on the (data-only) MosaicRule.
var multidimensionalDefinition = new[]
{
    new DimensionalDefinition
    {
        VariableName = "water_temp",
        DimensionName = "StdZ", // water depth
        Values = new DimensionalDefinitionValues(valueArray: [0L]), // sea surface or 0ft
        IsSlice = true
    }
};

var mosaicRule = new MosaicRule { MultidimensionalDefinition = multidimensionalDefinition };
```

## A definition deep below the surface

<!-- key: dymaptic.GeoBlazor.Components.DimensionalDefinition#class:DimensionalDefinition#2 hash: 7979340df3696dca -->

```csharp
var multidimensionalDefinition = new[]
{
    new DimensionalDefinition
    {
        VariableName = "water_temp",
        DimensionName = "StdZ", // water depth
        Values = new DimensionalDefinitionValues(valueArray: [-5000L]), // 5000 m below
        IsSlice = true
    }
};

var mosaicRule = new MosaicRule { MultidimensionalDefinition = multidimensionalDefinition };
```

## A range of values

<!-- key: dymaptic.GeoBlazor.Components.DimensionalDefinition#property:Values#1 hash: a94ae9a147b08f65 -->

```csharp
var definition = new DimensionalDefinition
{
    VariableName = "water_temp",
    DimensionName = "StdZ"
};

// ArcGIS: definition.values = [[-10, 10]]. GeoBlazor takes each range as a (minimum, maximum) pair,
// where -10 is the minimum valid value and 10 is the maximum valid value.
definition.Values = new DimensionalDefinitionValues(valueTupleArray: [(-10L, 10L)]);
```
