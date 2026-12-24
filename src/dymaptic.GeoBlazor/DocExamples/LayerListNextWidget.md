## React to a catalog list action

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:CatalogLayerList#1 hash: 0711e4ad8c0af37a -->

```razor
@* ArcGIS wires a reactiveUtils handler onto the nested catalogLayerList element. GeoBlazor builds the
   catalog list from CatalogOptions and raises OnTriggerAction for the actions it shows. *@
<LayerListNextWidget @ref="layerList" OnTriggerAction="OnTriggerAction" />

@code {
    private LayerListNextWidget? layerList;

    private async Task OnTriggerAction(LayerListTriggerActionEvent actionEvent)
    {
        if (actionEvent.Action.ActionId != "add-layer")
        {
            return;
        }

        await AddLayerFromDynamicGroup(actionEvent.Item);
    }
}
```

## React to a table list action

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:TableList#1 hash: 077268065bcaefeb -->

```razor
@* ArcGIS wires a reactiveUtils handler onto the nested tableList element. GeoBlazor raises
   OnTriggerAction for the actions the nested table list shows. *@
<LayerListNextWidget OnTriggerAction="OnTriggerAction" />

@code {
    private Task OnTriggerAction(LayerListTriggerActionEvent actionEvent)
    {
        if (actionEvent.Action.ActionId == "information")
        {
            Console.WriteLine(actionEvent.Item.Title);
        }

        return Task.CompletedTask;
    }
}
```

## Add actions to a list item

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:ListItemCreatedFunction#1 hash: 1e77b4e2b2462aa1 -->

```razor
@* ArcGIS: layerListElement.listItemCreatedFunction = (event) => …. GeoBlazor raises the same
   callback through OnListItemCreatedFunction, and the item arrives on the event. *@
<LayerListNextWidget OnListItemCreatedFunction="OnListItemCreated" />

@code {
    private Task OnListItemCreated(ListItemModifierEvent modifierEvent)
    {
        ListItem item = modifierEvent.Item;

        if (item.Title == "US Demographics")
        {
            // Two inner arrays put the actions in two groups with a separator between them.
            item.ActionsSections =
            [
                [
                    new ActionButton(title: "Go to full extent", icon: "zoom-out-fixed",
                        actionId: "full-extent"),
                    new ActionButton(title: "Layer information", icon: "information",
                        actionId: "information")
                ],
                [
                    new ActionButton(title: "Increase opacity", icon: "chevron-up",
                        actionId: "increase-opacity"),
                    new ActionButton(title: "Decrease opacity", icon: "chevron-down",
                        actionId: "decrease-opacity")
                ]
            ];
        }

        return Task.CompletedTask;
    }
}
```

## Multiple selection

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:SelectionMode#1 hash: 294bef8b5f2d95c5 -->

```razor
@* ArcGIS: layerListElement.selectionMode = "multiple". GeoBlazor uses the SelectionMode enum. *@
<LayerListNextWidget SelectionMode="SelectionMode.Multiple" />
```

## Options for the knowledge graph list

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:KnowledgeGraphOptions#1 hash: 297e910cd963f6df -->

```razor
@* The knowledge graph list is a TableListWidget in GeoBlazor, so its options are that widget's properties. *@
<LayerListNextWidget>
    <TableListWidget FilterPlaceholder="Filter tables" MinFilterItems="1"
                     OnListItemCreatedFunction="OnListItemCreated" />
</LayerListNextWidget>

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

## Enable dragging

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:DragEnabled#1 hash: 3b13e5fcb6b807af -->

```razor
<LayerListNextWidget DragEnabled="true" />
```

## Walk back out of the catalog list

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:OpenedLayers#1 hash: 4b9216190982a342 -->

```csharp
// ArcGIS pops openedLayers to step back to the main list. GeoBlazor exposes the opened layers as a
// read-only list, so the same step is taken by hiding the catalog list again.
IReadOnlyList<ILayerListFlowLayer>? opened = layerList.OpenedLayers;
layerList.HideCatalogLayerList = true;
```

## Minimum items before dragging is enabled

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:MinDragEnabledItems#1 hash: 6753ff80b0e309b8 -->

```razor
<LayerListNextWidget DragEnabled="true" MinDragEnabledItems="5" />
```

## Filter placeholder

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:FilterPlaceholder#1 hash: 78378f103dfbf2fa -->

```razor
<LayerListNextWidget FilterPlaceholder="Filter layers" />
```

## Read the filter text

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:FilterText#1 hash: 9374eb44ef431a99 -->

```csharp
// ArcGIS watches filterText with reactiveUtils. GeoBlazor exposes the same text as a two-way bindable
// parameter, so a property in the page holds the current value.
string? filterText = layerList.FilterText;
Console.WriteLine(filterText);
```

## Hide items that do not match

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:FilterPredicate#1 hash: b5bcc63ce3d294c1 -->

```csharp
// The predicate receives the list item, which the interface does not type, so match it first.
layerList.OnFilterPredicate = item => Task.FromResult(
    item is ListItem listItem && listItem.Title?.ToLowerInvariant().Contains("streets") == true);
```

## Options for the catalog list

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:CatalogOptions#1 hash: cf927676340a7fd4 -->

```razor
<LayerListNextWidget>
    <CatalogLayerListWidget SelectionMode="SelectionMode.Single"
                            OnListItemCreatedFunction="OnCatalogItemCreated" />
</LayerListNextWidget>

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

## Show visibility as checkboxes

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:VisibilityAppearance#1 hash: d02e4a77292b045c -->

```razor
<LayerListNextWidget VisibilityAppearance="VisibilityAppearance.Checkbox" />
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:HeadingLevel#1 hash: deae4aad7d6d02da -->

```razor
<LayerListNextWidget HeadingLevel="HeadingLevel.H3" />
```

## Collapse the list at start

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:Collapsed#1 hash: ea04a88e93deff29 -->

```razor
<LayerListNextWidget Collapsed="true" />
```

## Minimum items before the filter appears

<!-- key: dymaptic.GeoBlazor.Components.Widgets.LayerListNextWidget#property:MinFilterItems#1 hash: f9c44d61f59a0d99 -->

```razor
<LayerListNextWidget ShowFilter="true" MinFilterItems="5" />
```
