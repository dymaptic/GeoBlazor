## Options for the knowledge graph list

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListWidget#property:KnowledgeGraphOptions#1 hash: 13532d6e8d79cd3b -->

```razor
@* The knowledge graph list is a TableListWidget in GeoBlazor, so its options are that widget's properties. *@
<LayerListWidget>
    <TableListWidget FilterPlaceholder="Filter tables" MinFilterItems="1"
                     ShowErrors="true" ShowFilter="true"
                     OnListItemCreatedFunction="OnListItemCreated" />
</LayerListWidget>

@code {
    private Task OnListItemCreated(ListItemModifierEvent modifierEvent)
    {
        modifierEvent.Item.ActionsSections =
        [
            [
                new ActionButton(title: "Show table", icon: "table", actionId: "open-table"),
                new ActionButton(title: "Show information", icon: "information",
                    actionId: "information")
            ]
        ];

        return Task.CompletedTask;
    }
}
```

## Customize a layer list item

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListWidget#property:ListItemCreatedFunction#1 hash: 879497de993b7c8f -->

```razor
<LayerListWidget OnListItemCreatedFunction="OnListItemCreated" />

@code {
    private Task OnListItemCreated(ListItemModifierEvent modifierEvent)
    {
        ListItem item = modifierEvent.Item;

        if (item.Title == "US Demographics")
        {
            // Open the item, rename it, and give it one action.
            item.Open = true;
            item.Title = "Population by county";
            item.ActionsSections =
            [
                [new ActionButton(title: "Go to full extent", icon: "zoom-out-fixed",
                    actionId: "full-extent")]
            ];
        }

        return Task.CompletedTask;
    }
}
```

## Options for the catalog list

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListWidget#property:CatalogOptions#1 hash: c1c3f861b2afae23 -->

```razor
<LayerListWidget>
    <CatalogLayerListWidget SelectionMode="SelectionMode.Single" ShowFilter="true"
                            OnListItemCreatedFunction="OnCatalogItemCreated" />
</LayerListWidget>

@code {
    private Task OnCatalogItemCreated(ListItemModifierEvent modifierEvent)
    {
        modifierEvent.Item.ActionsSections =
        [
            [new ActionButton(title: "Add layer to map", icon: "add-layer", actionId: "add-layer")]
        ];

        return Task.CompletedTask;
    }
}
```
