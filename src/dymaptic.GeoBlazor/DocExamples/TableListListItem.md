## List item with panel content

<!-- key: dymaptic.GeoBlazor.Components.TableListListItem#property:Panel#1 hash: 3c1a6c1590aa82b7 -->

```csharp
// Display custom content in the TableList panel via OnListItemCreatedFunction
// The function receives a ListItemModifierEvent with the Item property
var tableList = new TableListWidget(
    onListItemCreatedFunction: evt =>
    {
        // evt.Item is a ListItem (the base type for TableListListItem)
        // Cast to TableListListItem to access Panel property
        if (evt.Item is TableListListItem item)
        {
            // Set panel content and icon for the list item
            await item.SetPanel(new TableListItemPanelWidget
            {
                Content = myDivElement, // ElementReference to a DOM element
                Icon = "graph-bar"
            });
        }
        return Task.CompletedTask;
    }
);

ElementReference myDivElement;
```
