## Collapsed

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:Collapsed#1 hash: c285dc758a1cdb9b -->

```razor
<TableListWidget Collapsed="true" />
```

## Drag enabled

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:DragEnabled#1 hash: ecf185cb9fe7cfb6 -->

```razor
<TableListWidget DragEnabled="true" />
```

## Filter placeholder

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:FilterPlaceholder#1 hash: 8f10b978f0eec299 -->

```razor
<TableListWidget FilterPlaceholder="Filter layers" />
```

## Filter predicate

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:FilterPredicate#1 hash: 21e0f5a91ff34430 -->

```csharp
// ArcGIS assigns the predicate directly. GeoBlazor takes the same predicate as a function parameter.
tableList.OnFilterPredicate = item => item.Title != null && item.Title.Contains("streets", StringComparison.OrdinalIgnoreCase);
```

## Filter text

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:FilterText#1 hash: 0c08d630811e8f7d -->

```csharp
// ArcGIS watches filterText with reactiveUtils. GeoBlazor reads the same value as a parameter.
tableList.FilterText = "streets";

Console.WriteLine(tableList.FilterText);
```

## Action on each created item

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:ListItemCreatedFunction#1 hash: bf22caf877999b43 -->

```csharp
// ArcGIS assigns listItemCreatedFunction. GeoBlazor takes the same callback as OnListItemCreatedFunction.
tableList.OnListItemCreatedFunction = async modifierEvent =>
{
    modifierEvent.Item.ActionsSections =
    [
        [
            new ActionButton
            {
                Title = "Open in feature table",
                Icon = "table",
                ActionId = "open-table"
            }
        ]
    ];
};
```

## Minimum items before dragging

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:MinDragEnabledItems#1 hash: f329cd577dbe3fb1 -->

```razor
@* Dragging turns on only once the list holds five items. *@
<TableListWidget DragEnabled="true" MinDragEnabledItems="5" />
```

## Minimum items before filtering

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:MinFilterItems#1 hash: bbdfa5c64359fd01 -->

```razor
@* The filter box appears only once the list holds five items. *@
<TableListWidget ShowFilter="true" MinFilterItems="5" />
```

## Selection mode

<!-- key: dymaptic.GeoBlazor.Components.Widgets.TableListWidget#property:SelectionMode#1 hash: 3e9e4a0b68086bff -->

```razor
<TableListWidget SelectionMode="Multiple" />
```
