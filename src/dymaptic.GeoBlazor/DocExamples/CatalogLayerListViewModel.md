## Add an action to each catalog layer list item

<!-- key: dymaptic.GeoBlazor.Components.CatalogLayerListViewModel#property:ListItemCreatedFunction#1 hash: 97964cdda91fd45d -->

```csharp
var viewModel = new CatalogLayerListViewModel
{
    CatalogLayer = catalogLayer,
    // ArcGIS: listItemCreatedFunction receives an event whose `item` is the layer list item being
    // created. GeoBlazor hands the ListItem to the function directly.
    ListItemCreatedFunction = item =>
    {
        item.ActionsSections =
        [
            [
                new ActionButton
                {
                    Title = "Add layer to map",
                    Icon = "add-layer",
                    ActionId = "add-layer"
                }
            ]
        ];

        return Task.FromResult(item);
    }
};
```
