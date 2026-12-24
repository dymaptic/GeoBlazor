## Symbols that swap at a scale threshold

<!-- key: dymaptic.GeoBlazor.Model.UniqueValueInfo#property:AlternateSymbols#1 hash: 06a64e7ac4ad39ce -->

```csharp
// ArcGIS: uniqueValueRenderer.uniqueValueInfos = [{ value, symbol, alternateSymbols }]. GeoBlazor takes the
// same UniqueValueInfo records; AlternateSymbols holds the symbols used once the view zooms past the scale
// thresholds carried inside each CIMSymbol.
UniqueValueRenderer renderer = new()
{
    UniqueValueInfos =
    [
        new UniqueValueInfo
        {
            Value = new AttributeValue("Interstate"),
            Symbol = highwaySymbol,
            AlternateSymbols = [zoomedInHighwaySymbol]
        }
    ]
};
```
