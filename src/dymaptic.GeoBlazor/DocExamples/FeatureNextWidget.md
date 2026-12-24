## Graphic shown by the widget

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureNextWidget#property:Graphic#1 hash: 848eb11a024e89c2 -->

```csharp
// ArcGIS autocasts the symbol and the popup template. GeoBlazor names the types, and the attributes
// arrive as an AttributesDictionary.
var graphic = new Graphic(
    geometry: view.Center,
    symbol: new SimpleMarkerSymbol(color: "blue", size: 8, style: SimpleMarkerSymbolStyle.Square),
    attributes: new AttributesDictionary(new Dictionary<string, object?>
    {
        ["name"] = "Spruce",
        ["family"] = "Pinaceae",
        ["count"] = 126
    }),
    popupTemplate: new PopupTemplate(content: "Spruce, family Pinaceae, count {count}"));

feature.Graphic = graphic;
```
