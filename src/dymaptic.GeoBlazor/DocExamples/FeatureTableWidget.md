## Filter the table to the view extent

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:FilterGeometry#1 hash: 17f2427405a7896d -->

```razor
@* ArcGIS waits for view.stationary with reactiveUtils. Blazor raises OnViewChange for the same moment,
   and the view's Extent is the geometry the filter needs. *@
<MapView @ref="view" Longitude="-118" Latitude="34" Zoom="10" OnViewChange="OnViewChange">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <FeatureTableWidget @ref="featureTable" SyncViewSelection="true" />
</MapView>

@code {
    private MapView? view;
    private FeatureTableWidget? featureTable;

    private void OnViewChange()
    {
        if (view?.Extent is not null)
        {
            featureTable!.FilterGeometry = view.Extent;
        }
    }
}
```

## Highlight features and follow the highlights

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:HighlightIds#1 hash: 23a319dc65b6a983 -->

```csharp
// ArcGIS pushes ids into the highlightIds collection and listens to its change event. GeoBlazor takes
// the whole list, so a second set of highlights is added by assigning a new list.
featureTable.HighlightIds = [.. featureTable.HighlightIds ?? [], 2, 3, 4];
```

## Discard pending edits

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#parameter:DiscardPendingEdits.ShowWarningPrompt#1 hash: 3d8d11e794996c2e -->

```csharp
// ArcGIS: table.discardPendingEdits() discards everything; the second argument asks the user first.
// GeoBlazor's edits parameter carries no fields yet, so only the whole-table form is available.
await table.DiscardPendingEdits();

bool? editsWereDiscarded = await table.DiscardPendingEdits(showWarningPrompt: true);
```

## Column templates with sort priorities

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:TableTemplate#1 hash: 47e6fa2bc5d6f357 -->

```csharp
// ArcGIS autocasts type: "field" into a FieldColumnTemplate. GeoBlazor names the type directly.
table.TableTemplate = new TableTemplate
{
    ColumnTemplates =
    [
        new FieldColumnTemplate(fieldName: "ObjectId", direction: SortDirection.Asc,
            initialSortPriority: 1),
        new FieldColumnTemplate(fieldName: "NAME", label: "Name", direction: SortDirection.Asc,
            initialSortPriority: 0),
        new FieldColumnTemplate(fieldName: "STATUS", label: "Status", direction: SortDirection.Asc,
            initialSortPriority: 2)
    ]
};
```

## Hidden fields

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:HiddenFields#1 hash: 7a1a250e96a60f0a -->

```razor
@* The layer feeds the table, and two of its fields stay out of the columns. *@
<FeatureTableWidget LayerUrl="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0"
                    HiddenFields="@(new[] { "Primary_Type", "incident_date" })" />
```

## Filter the table to a time extent

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:TimeExtent#1 hash: a95d3233b58d6e54 -->

```csharp
// ArcGIS watches timeSlider.timeExtent and copies it onto the table. In Blazor the time slider raises
// OnTimeExtentChange, and the handler makes the same assignment.
featureTable.TimeExtent = timeSlider.TimeExtent;
```

## Table for a layer already in the map

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:MapLayerId#1 hash: b8304d3527982174 -->

```razor
@* The HTML sample points the table at a layer of an existing map by id. GeoBlazor does the same with
   MapLayerId, and the view selection and extent options are widget parameters. *@
<MapView Longitude="-118" Latitude="34" Zoom="10">
    <Map>
        <PortalItem PortalItemId="56cb159275394410a2a928be9c6f5c2a" />
    </Map>
    <FeatureTableWidget MapLayerId="1841c01f604-layer-5" SyncViewSelection="true"
                        FilterByViewExtent="true" />
</MapView>
```

## Bring back a normally hidden field

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:HiddenFields#2 hash: ce8359627349ecf7 -->

```csharp
// ArcGIS marks the column template visible to bring a normally hidden field back. GeoBlazor's
// FieldColumnTemplate has no visibility flag, so the field is named in the template and left out of
// HiddenFields.
table.TableTemplate = new TableTemplate
{
    ColumnTemplates = [new FieldColumnTemplate(fieldName: "date_created", label: "Date created")]
};

table.HiddenFields = [];
```

## Sort by several columns

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:MultipleSortEnabled#1 hash: e604731cf272d40e -->

```csharp
// Multiple sorting needs the flag plus a priority on each column template.
table.MultipleSortEnabled = true;
table.TableTemplate = new TableTemplate
{
    ColumnTemplates =
    [
        new FieldColumnTemplate(fieldName: "ObjectId", direction: SortDirection.Asc,
            initialSortPriority: 1),
        new FieldColumnTemplate(fieldName: "Name", direction: SortDirection.Asc,
            initialSortPriority: 0),
        new FieldColumnTemplate(fieldName: "Status", direction: SortDirection.Asc,
            initialSortPriority: 2)
    ]
};
```

## Highlight the row under the pointer

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:RowHighlightIds#1 hash: e7fc349b65aa82cf -->

```razor
@* ArcGIS listens for cell-pointerover and cell-pointerout. GeoBlazor raises the same two events. *@
<FeatureTableWidget @ref="featureTable" LayerUrl="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3"
                    OnCellPointerover="OnCellPointerover"
                    OnCellPointerout="OnCellPointerout" />

@code {
    private FeatureTableWidget? featureTable;

    private void OnCellPointerover(TableInteractionCellPointeroverEvent pointerEvent)
    {
        if (pointerEvent.ObjectId is null)
        {
            return;
        }

        List<ObjectId> rowHighlightIds = [.. featureTable!.RowHighlightIds ?? []];

        if (!rowHighlightIds.Contains(pointerEvent.ObjectId))
        {
            rowHighlightIds.Add(pointerEvent.ObjectId);
            featureTable.RowHighlightIds = rowHighlightIds;
        }
    }

    private void OnCellPointerout(TableInteractionCellPointeroutEvent pointerEvent)
    {
        if (pointerEvent.ObjectId is null)
        {
            return;
        }

        featureTable!.RowHighlightIds = (featureTable.RowHighlightIds ?? [])
            .Where(id => !Equals(id, pointerEvent.ObjectId))
            .ToList();
    }
}
```

## Action column that zooms to the feature

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeatureTableWidget#property:ActionColumnConfig#1 hash: f8cb20d6ea9ce637 -->

```csharp
// ArcGIS: featureTable.actionColumnConfig = { label, icon, callback }. The callback receives the
// feature, so the same zoom works here.
featureTable.ActionColumnConfig = new ActionColumnConfig
{
    Label = "Go to feature",
    Icon = "zoom-to-object",
    OnCallback = (index, feature, native) => view.GoTo(feature)
};
```
