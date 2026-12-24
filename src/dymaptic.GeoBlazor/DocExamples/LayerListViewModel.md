## Move a list item to the end

<!-- key: dymaptic.GeoBlazor.Components.LayerListViewModel#parameter:MoveListItem.NewIndex#1 hash: 8e349b52efbf90b4 -->

```csharp
// ArcGIS: viewModel.moveListItem(item, null, null, lastIndex).
// GeoBlazor takes the item, the two group parents it moves between, and the new index.
IReadOnlyList<ListItem>? items = _layerListViewModel.OperationalItems;
ListItem first = items![0];
int lastIndex = items.Count - 1;

await _layerListViewModel.MoveListItem(first, fromParentItem: null, toParentItem: null, newIndex: lastIndex);
```

## Move a sublayer into another group

<!-- key: dymaptic.GeoBlazor.Components.LayerListViewModel#parameter:MoveListItem.NewIndex#2 hash: 1130ed6be6070aa9 -->

```csharp
// ArcGIS: moveListItem(subItem1, parentItem1, parentItem2, 0), which moves the first child
// of the first group to the top of the second group.
IReadOnlyList<ListItem>? items = _layerListViewModel.OperationalItems;
ListItem parentItem1 = items![0];
ListItem subItem1 = parentItem1.Children![0];
ListItem parentItem2 = items[1];

await _layerListViewModel.MoveListItem(subItem1, parentItem1, parentItem2, newIndex: 0);
```

## Customize each list item as it is created

<!-- key: dymaptic.GeoBlazor.Components.LayerListViewModel#property:ListItemCreatedFunction#1 hash: 0455d5bba3b8ba36 -->

```razor
@* ArcGIS assigns layerListViewModel.listItemCreatedFunction; GeoBlazor takes the same callback
   on the view model, where it returns the item to show. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <LayerListWidget ViewModel="@_layerListViewModel" Position="OverlayPosition.TopRight" />
</MapView>

@code {
    private readonly LayerListViewModel _layerListViewModel = new()
    {
        OnListItemCreatedHandler = OnListItemCreated
    };

    private Task<ListItem> OnListItemCreated(ListItem item)
    {
        if (item.Title == "US Demographics")
        {
            // Open the list item and give it a more descriptive title.
            item.Open = true;
            item.Title = "Population by county";

            // An action that zooms to the layer's full extent.
            item.ActionsSections =
            [
                [
                    new ActionButton(
                        title: "Go to full extent",
                        icon: "esri-icon-zoom-out-fixed",
                        actionId: "full-extent")
                ]
            ];
        }

        return Task.FromResult(item);
    }
}
```
