## Alternate symbols by map scale

<!-- key: dymaptic.GeoBlazor.Components.ClassBreakInfo#property:AlternateSymbols#1 hash: 64676d16982020bc -->

```csharp
// ArcGIS builds a CIMSymbol whose data is a CIMSymbolReference carrying the scale range it applies
// to. GeoBlazor types that reference, so minScale and maxScale are set on the reference itself.
var classBreakInfo = new ClassBreakInfo
{
    MinValue = 0,
    MaxValue = 100,
    Label = "0-100",
    // Used while the view's scale is less than 5,000,000.
    Symbol = new CIMSymbol
    {
        Data = new CIMSymbolReference { MinScale = 5_000_000, MaxScale = 0 }
    },
    // Used while the view's scale is greater than 5,000,000.
    AlternateSymbols =
    [
        new CIMSymbol
        {
            Data = new CIMSymbolReference { MinScale = 0, MaxScale = 5_000_000 }
        }
    ]
};
```
