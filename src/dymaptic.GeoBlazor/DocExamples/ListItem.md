## Stop a group's children from being sorted

<!-- key: dymaptic.GeoBlazor.Components.ListItem#property:ChildrenSortable#1 hash: fc6678f591b449b3 -->

```csharp
// ArcGIS: listItem.childrenSortable = false.
void LockChildOrder(ListItem listItem)
{
    listItem.ChildrenSortable = false;
}
```

## Hide one layer from the layer list

<!-- key: dymaptic.GeoBlazor.Components.ListItem#property:Hidden#1 hash: 966fbe2b8fab9ae5 -->

```csharp
// ArcGIS hides the item inside listItemCreatedFunction. GeoBlazor takes the same callback
// on the layer list view model.
Task<ListItem> OnListItemCreated(ListItem item)
{
    if (item.Title == "USA - Highways")
    {
        item.Hidden = true;
    }

    return Task.FromResult(item);
}
```

## Open each list item to a legend

<!-- key: dymaptic.GeoBlazor.Components.ListItem#property:Panel#1 hash: fc9b8b35e71c81d2 -->

```csharp
// ArcGIS: item.panel = { content: "legend" }. GeoBlazor names the same setting on the panel widget.
Task<ListItem> OnListItemCreated(ListItem item)
{
    item.Panel = new ListItemPanelWidget(showLegendContent: true);

    return Task.FromResult(item);
}
```

## Point a list item panel at rendered content

<!-- key: dymaptic.GeoBlazor.Components.ListItem#property:Panel#2 hash: 9592dfb3fbdbb3d0 -->

```csharp
// ArcGIS hands the panel a DOM element from document.getElementById; in Blazor the panel
// points at an element by its container id instead.
Task<ListItem> OnListItemCreated(ListItem item)
{
    item.Panel = new ListItemPanelWidget(
        containerId: "myDiv",
        icon: "pie-chart",
        open: item.Open);

    return Task.FromResult(item);
}
```

## Stop a list item from being sorted

<!-- key: dymaptic.GeoBlazor.Components.ListItem#property:Sortable#1 hash: cf5ed4f775cd9106 -->

```csharp
// ArcGIS: listItem.sortable = false.
void LockItemOrder(ListItem listItem)
{
    listItem.Sortable = false;
}
```
