## Route symbols

<!-- key: dymaptic.GeoBlazor.Components.Symbols.RouteSymbols#class:RouteSymbols#1 hash: 2b54b4bece15e1bd -->

```csharp
// A thick cyan line for the directions, with the direction points and the overall route line hidden.
RouteLayer layer = new()
{
    DefaultSymbols = new RouteSymbols
    {
        DirectionLines = new SimpleLineSymbol(
            color: new MapColor(105, 220, 255),
            width: 7,
            cap: LineCap.Round,
            join: Join.Round),
        DirectionPoints = null,
        RouteInfo = null
    }
};
```
