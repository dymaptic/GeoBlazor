## Options for the catalog list

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:CatalogOptions#1 hash: 010d177ca4f24914 -->

```razor
@* The catalog options are a nested CatalogLayerListWidget in GeoBlazor; its own properties replace the
   visibleElements block. *@
<BasemapLayerListWidget>
    <CatalogLayerListWidget SelectionMode="SelectionMode.Single"
                            ShowFilter="true"
                            ShowTemporaryLayerIndicators="true"
                            OnListItemCreatedFunction="OnCatalogItemCreated" />
</BasemapLayerListWidget>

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

## Enable dragging

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:DragEnabled#1 hash: 0a988bb37d38e4e9 -->

```razor
<BasemapLayerListWidget DragEnabled="true" />
```

## Read the base layer filter text

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:BaseFilterText#1 hash: 11aa4888b37ca568 -->

```csharp
// ArcGIS watches baseFilterText with reactiveUtils. GeoBlazor exposes it as a two-way bindable
// parameter, so the page holds the current text.
string? baseFilterText = basemapLayerList.BaseFilterText;
Console.WriteLine(baseFilterText);
```

## Hide base layers that do not match

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:BaseFilterPredicate#1 hash: 18739344c8d7855c -->

```csharp
basemapLayerList.OnBaseFilterPredicate = item => Task.FromResult(
    item.Title?.ToLowerInvariant().Contains("streets") == true);
```

## Allow editing the basemap title

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:EditingTitle#1 hash: 276daa1a9326ab42 -->

```razor
@* Editing the title needs both the editing flag and the edit button. *@
<BasemapLayerListWidget EditingTitle="true" ShowEditTitleButton="true" />
```

## Hide reference layers that do not match

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:ReferenceFilterPredicate#1 hash: 44d40be200fb7c60 -->

```csharp
basemapLayerList.OnReferenceFilterPredicate = item => Task.FromResult(
    item.Title?.ToLowerInvariant().Contains("streets") == true);
```

## Read the reference layer filter text

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:ReferenceFilterText#1 hash: 77914e6d2300ca6a -->

```csharp
// ArcGIS watches referenceFilterText with reactiveUtils. GeoBlazor exposes it as a two-way bindable
// parameter, so the page holds the current text.
string? referenceFilterText = basemapLayerList.ReferenceFilterText;
Console.WriteLine(referenceFilterText);
```

## Rename and open a reference layer item

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:ReferenceListItemCreatedFunction#1 hash: 80d5e82a114e7192 -->

```razor
<BasemapLayerListWidget OnReferenceListItemCreatedFunction="OnReferenceItemCreated" />

@code {
    private Task OnReferenceItemCreated(ListItemModifierEvent modifierEvent)
    {
        ListItem referenceListItem = modifierEvent.Item;

        if (referenceListItem.Title == "World Imagery_01_reference_layer")
        {
            referenceListItem.Title = "Reference layer";
            referenceListItem.Open = true;
        }

        return Task.CompletedTask;
    }
}
```

## Rename and open a base layer item

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:BaseListItemCreatedFunction#1 hash: 8fbe334f747680f5 -->

```razor
@* ArcGIS: baseListItemCreatedFunction. GeoBlazor raises the same callback for the base list only. *@
<BasemapLayerListWidget OnBaseListItemCreatedFunction="OnBaseItemCreated" />

@code {
    private Task OnBaseItemCreated(ListItemModifierEvent modifierEvent)
    {
        ListItem baseListItem = modifierEvent.Item;

        if (baseListItem.Title == "World Imagery_01")
        {
            baseListItem.Title = "World Imagery";
            baseListItem.Open = true;
        }

        return Task.CompletedTask;
    }
}
```

## Filter placeholder

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:FilterPlaceholder#1 hash: 9ef910d2179ad224 -->

```razor
<BasemapLayerListWidget FilterPlaceholder="Filter layers" />
```

## Collapse the list at start

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:Collapsed#1 hash: ab21d48f499f8608 -->

```razor
<BasemapLayerListWidget Collapsed="true" />
```

## Show visibility as checkboxes

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:VisibilityAppearance#1 hash: af9fd991432fe7e2 -->

```razor
<BasemapLayerListWidget VisibilityAppearance="VisibilityAppearance.Checkbox" />
```

## Multiple selection

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:SelectionMode#1 hash: c2ab87ff9837eb6f -->

```razor
<BasemapLayerListWidget SelectionMode="SelectionMode.Multiple" />
```

## Minimum items before the filter appears

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:MinFilterItems#1 hash: d53f678baca58566 -->

```razor
<BasemapLayerListWidget ShowFilter="true" MinFilterItems="5" />
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BasemapLayerListWidget#property:HeadingLevel#1 hash: f3015f5290d561bd -->

```razor
@* The component title renders as an h3. *@
<BasemapLayerListWidget HeadingLevel="HeadingLevel.H3" />
```
