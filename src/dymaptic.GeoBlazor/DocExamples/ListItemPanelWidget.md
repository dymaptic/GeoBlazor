## Legend panel opened by default

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ListItemPanelWidget#property:Open#1 hash: 6df90f8e568e7071 -->

```razor
@* ArcGIS: item.panel = { content: "legend", open: true }. GeoBlazor: a ListItemPanelWidget on the item. *@
<LayerListWidget OnListItemCreatedFunction="OnListItemCreated" />

@code {
    private Task OnListItemCreated(ListItemModifierEvent modifierEvent)
    {
        modifierEvent.Item.Panel = new ListItemPanelWidget(
            content: [LayerListListItemPanelContentValue.Legend], open: true);

        return Task.CompletedTask;
    }
}
```

## Legend panel

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ListItemPanelWidget#class:ListItemPanelWidget#1 hash: 880b56f94c78ea2b -->

```razor
<LayerListWidget OnListItemCreatedFunction="OnListItemCreated" />

@code {
    private Task OnListItemCreated(ListItemModifierEvent modifierEvent)
    {
        // Every list item gets a legend panel.
        modifierEvent.Item.Panel = new ListItemPanelWidget(
            content: [LayerListListItemPanelContentValue.Legend]);

        return Task.CompletedTask;
    }
}
```

## Legend panel content

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ListItemPanelWidget#property:Content#1 hash: c16ddf9dc6f88439 -->

```csharp
// Content takes the legend value, a widget, a string or a DOM element; the legend value is the shorthand.
item.Panel = new ListItemPanelWidget(content: [LayerListListItemPanelContentValue.Legend]);
```

## Hide the panel for one layer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ListItemPanelWidget#property:Visible#1 hash: 1552bde7c2c87bad -->

```csharp
// ArcGIS sets item.panel.visible = false. GeoBlazor takes visibility as a constructor argument, so the
// panel is built with it.
item.Panel = new ListItemPanelWidget(content: [LayerListListItemPanelContentValue.Legend], open: true);

if (item.Title?.Contains("Confidential") == true)
{
    item.Panel = new ListItemPanelWidget(
        content: [LayerListListItemPanelContentValue.Legend], visible: false);
}
```

## Disable the panel for a hidden layer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ListItemPanelWidget#property:Disabled#1 hash: 63daa4b44e93c422 -->

```razor
<LayerListWidget OnListItemCreatedFunction="OnListItemCreated" />

@code {
    private Task OnListItemCreated(ListItemModifierEvent modifierEvent)
    {
        ListItem item = modifierEvent.Item;

        // ArcGIS reads item.layer.visible; GeoBlazor does not put the layer on the list item, so the
        // visibility comes from the layer the page already holds.
        if (featureLayer.Visible == false)
        {
            item.Panel = new ListItemPanelWidget(
                content: [LayerListListItemPanelContentValue.Legend], disabled: true);
        }

        return Task.CompletedTask;
    }
}
```
