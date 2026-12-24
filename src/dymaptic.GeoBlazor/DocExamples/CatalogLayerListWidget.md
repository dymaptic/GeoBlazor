## Hide catalog items that do not match

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:FilterPredicate#1 hash: 016b40c32d8e86b7 -->

```csharp
catalogLayerList.OnFilterPredicate = item => Task.FromResult(
    item.Title?.ToLowerInvariant().Contains("streets") == true);
```

## Add an action to catalog items

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:ListItemCreatedFunction#1 hash: 803bd3981754284f -->

```razor
<CatalogLayerListWidget OnListItemCreatedFunction="OnListItemCreated" />

@code {
    private Task OnListItemCreated(ListItemModifierEvent modifierEvent)
    {
        ListItem item = modifierEvent.Item;

        if (IsLayerFromCatalog(item))
        {
            item.ActionsSections =
            [
                [new ActionButton(title: "Add layer to map", icon: "add-layer", actionId: "add-layer")]
            ];
        }

        return Task.CompletedTask;
    }

    // The JS sample tests item.layer; the layer itself is not on the list item in GeoBlazor, so the
    // check runs against the item your catalog knows.
    private static bool IsLayerFromCatalog(ListItem item) => true;
}
```

## Show visibility as checkboxes

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:VisibilityAppearance#1 hash: 8b5ae36e22f7ec11 -->

```razor
<CatalogLayerListWidget VisibilityAppearance="VisibilityAppearance.Checkbox" />
```

## Catalog layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:CatalogLayer#1 hash: 96adfddecf71d6d6 -->

```razor
@* ArcGIS: catalogLayerListElement.catalogLayer = new CatalogLayer({ url }). *@
<CatalogLayerListWidget>
    <CatalogLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/SampleWorldCities/MapServer" />
</CatalogLayerListWidget>
```

## Filter placeholder

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:FilterPlaceholder#1 hash: a0fc1d57b6aa0ca9 -->

```razor
<CatalogLayerListWidget FilterPlaceholder="Filter layers" />
```

## Collapse the list at start

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:Collapsed#1 hash: b6fa25413ba500d8 -->

```razor
<CatalogLayerListWidget Collapsed="true" />
```

## Minimum items before the filter appears

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:MinFilterItems#1 hash: c0f3620c0173b6c0 -->

```razor
<CatalogLayerListWidget ShowFilter="true" MinFilterItems="5" />
```

## Multiple selection

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:SelectionMode#1 hash: d31f2db06bf4ce91 -->

```razor
<CatalogLayerListWidget SelectionMode="SelectionMode.Multiple" />
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:HeadingLevel#1 hash: e51d08159b8d027e -->

```razor
<CatalogLayerListWidget HeadingLevel="HeadingLevel.H3" />
```

## Read the filter text

<!-- key: dymaptic.GeoBlazor.Components.Widgets.CatalogLayerListWidget#property:FilterText#1 hash: e5c6b7a445ce0706 -->

```csharp
// ArcGIS watches filterText with reactiveUtils. GeoBlazor exposes it as a two-way bindable parameter,
// so the page holds the current text.
string? filterText = catalogLayerList.FilterText;
Console.WriteLine(filterText);
```
