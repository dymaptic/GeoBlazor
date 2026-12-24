## Create unique value class

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueClass#class:UniqueValueClass#1 hash: ccb2c02d19023fd4 -->

```csharp
var lowDensityCommercialClass = new UniqueValueClass(
    label: "C-2 | Community Commercial",
    symbol: new SimpleFillSymbol(color: new MapColor(255, 179, 219)),
    values:
    [
        new UniqueValue(value: "C-1"),
        new UniqueValue(value: "C-2")
    ]
);
```

## Set symbol

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueClass#property:Symbol#1 hash: 26bc9c1d5f2852cc -->

```csharp
lowDensityCommercialClass.Symbol = new SimpleFillSymbol(color: new MapColor(255, 179, 219));
await lowDensityCommercialClass.SetSymbol(lowDensityCommercialClass.Symbol);
```

## Single value

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueClass#property:Values#1 hash: fd0758dce3683573 -->

```csharp
// Features with the value of "High" in the renderer's field will be rendered with this class's symbol.
uniqueValueClass.Values = [new UniqueValue(value: "High")];
await uniqueValueClass.SetValues(uniqueValueClass.Values);
```

## Multiple values

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueClass#property:Values#2 hash: 04df1ee7e01d34db -->

```csharp
// Features with any of these values in the renderer's field will be rendered with this class's symbol.
uniqueValueClass.Values =
[
    new UniqueValue(value: "R-1"),
    new UniqueValue(value: "R-2"),
    new UniqueValue(value: "R-3"),
    new UniqueValue(value: "R-4"),
    new UniqueValue(value: "R-5")
];
await uniqueValueClass.SetValues(uniqueValueClass.Values);
```

## Combined values across fields

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueClass#property:Values#3 hash: faab97fcd88b7e80 -->

```csharp
// Features matching all three values across field, field2, and field3 will be rendered with this class's symbol.
uniqueValueClass.Values =
[
    new UniqueValue(
        value: "50,000-75,000",
        value2: "Republican",
        value3: "18-25"
    )
];
await uniqueValueClass.SetValues(uniqueValueClass.Values);
```

## Multiple combined value sets

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueClass#property:Values#4 hash: b03d41b04341f3b7 -->

```csharp
// Features matching any of these value combinations across field and field2 will be rendered with this class's symbol.
uniqueValueClass.Values =
[
    new UniqueValue(value: "Low", value2: "Low"),
    new UniqueValue(value: "Low", value2: "High"),
    new UniqueValue(value: "High", value2: "Low"),
    new UniqueValue(value: "High", value2: "High")
];
await uniqueValueClass.SetValues(uniqueValueClass.Values);
```
