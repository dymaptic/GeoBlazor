## Panel with a feature count

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListItemPanelWidget#class:TableListItemPanelWidget#1 hash: 0595908a1273b8c7 -->

```csharp
// ArcGIS sets item.panel inside the table list's item callback. GeoBlazor gives a table list item a typed Panel.
var item = new TableListListItem
{
    Panel = new TableListItemPanelWidget
    {
        Content =
        [
            new LayerListListItemPanelContent(
                layerListListItemPanelContentString: "Number of records: 128")
        ]
    }
};
```

## Panel content

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListItemPanelWidget#property:Content#1 hash: 8f7260742b85c13e -->

```csharp
// ArcGIS sets the content to a string inside the item callback. GeoBlazor takes a list of content values.
item.Panel!.Content =
[
    new LayerListListItemPanelContent(layerListListItemPanelContentString: "Number of records: 128")
];
```

## Disabled panel

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListItemPanelWidget#property:Disabled#1 hash: 3bd089bff3ab087c -->

```csharp
item.Panel!.Disabled = true;
```

## Open panel

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListItemPanelWidget#property:Open#1 hash: 0c370097c22c77a4 -->

```csharp
// The panel starts open when the list item is created.
item.Panel!.Open = true;
```
