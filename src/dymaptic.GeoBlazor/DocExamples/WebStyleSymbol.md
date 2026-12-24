## Web style by style name

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WebStyleSymbol#class:WebStyleSymbol#1 hash: 7bdd089a59d51cc7 -->

```razor
<WebStyleSymbol StyleName="EsriThematicShapesStyle" Name="Standing Diamond" />
```

## Web style by style URL

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WebStyleSymbol#class:WebStyleSymbol#2 hash: 30b7b294f7feb5c2 -->

```razor
<WebStyleSymbol StyleUrl="http://www.arcgis.com/sharing/rest/content/items/bf27400d167d4c2e8e12c8a46f87afe4/data"
                Name="Centered Sphere" />
```

## Fetch the symbol

<!-- key: dymaptic.GeoBlazor.Components.Symbols.WebStyleSymbol#parameter:FetchSymbol.Options#1 hash: ae61aa251acbb9e9 -->

```csharp
// WebStyleSymbol is a reference. Fetching it returns the actual symbol, which no longer refers to a web style.
Symbol? actualSymbol = await webStyleSymbol.FetchSymbol();

renderer.Symbol = actualSymbol;
```
