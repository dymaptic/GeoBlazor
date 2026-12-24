## Table bound to a layer and a column template

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#class:FeatureTableViewModel#1 hash: 0a36339609eab206 -->

```razor
@* ArcGIS builds the table from a viewModel of { layer, tableTemplate }; GeoBlazor takes the same pair as parameters. *@
<FeatureTableWidget ViewModel="@_viewModel" ContainerId="table-container" />

<div id="table-container" style="height: 400px;"></div>

@code {
    private readonly FeatureTableViewModel _viewModel = new()
    {
        Layers = [new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0")],
        TableTemplate = new TableTemplate([new FieldColumnTemplate { FieldName = "OBJECTID", Label = "Object ID" }])
    };
}
```

## Toggle a row's highlight when its cell is clicked

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#event:CellClick#1 hash: 1207bf2d62be4f26 -->

```razor
@* ArcGIS hides the selection column and toggles event.objectId in highlightIds on "cell-click". *@
<FeatureTableWidget @ref="_table"
                    Layer="@_layer"
                    HideSelectionColumn="true"
                    OnCellClick="OnCellClick" />

@code {
    private FeatureTableWidget? _table;
    private FeatureLayer? _layer;

    private async Task OnCellClick(TableInteractionCellClickEvent clickEvent)
    {
        if (_table is null || clickEvent.ObjectId is not { } objectId)
        {
            return;
        }

        IReadOnlyList<ObjectId>? highlighted = await _table.GetHighlightIds();

        if (highlighted?.Contains(objectId) == true)
        {
            await _table.RemoveFromHighlightIds(objectId);
        }
        else
        {
            await _table.AddToHighlightIds(objectId);
        }
    }
}
```

## Zoom to the row's feature on Enter

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#event:CellKeydown#1 hash: ffab1917ec2016fd -->

```razor
@* ArcGIS: featureTable.on("cell-keydown", e => … e.native.key === "Enter" … view.goTo(e.feature)). *@
<MapView @ref="_view" Longitude="-118.805" Latitude="34.027" Zoom="12">
    <FeatureTableWidget Layer="@_layer" OnCellKeydown="OnCellKeydown" />
</MapView>

@code {
    private MapView? _view;
    private FeatureLayer? _layer;

    private async Task OnCellKeydown(TableInteractionCellKeydownEvent keyEvent)
    {
        if (_view is null
            || keyEvent.Native?.TableInteractionEventNativeKeyboardEventArgs?.Key != "Enter"
            || keyEvent.Feature is null)
        {
            return;
        }

        await _view.GoTo(keyEvent.Feature);
    }
}
```

## Read a cell value

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#parameter:GetValue.FieldName#1 hash: f6fb4db6997bc209 -->

```csharp
var viewModel = new FeatureTableViewModel();

// ArcGIS: featureTable.viewModel.getValue(objectId, "OPENSTATUS") returns the rendered cell value.
AttributeValue? featureValue = await viewModel.GetValue(new ObjectId(1), "OPENSTATUS");

Console.WriteLine(featureValue);
```

## Action column with a zoom-to-feature button

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#property:ActionColumnConfig#1 hash: fdb765fc152791c6 -->

```razor
@* ArcGIS assigns viewModel.actionColumnConfig = { label, icon, callback }; GeoBlazor renders the config as a child. *@
<MapView @ref="_view" Longitude="-118.805" Latitude="34.027" Zoom="12">
    <FeatureTableWidget Layer="@_layer" ContainerId="table-container">
        <ActionColumnConfig Label="Go to feature"
                            Icon="zoom-to-object"
                            OnCallback="GoToFeature" />
    </FeatureTableWidget>
</MapView>

<div id="table-container" style="height: 400px;"></div>

@code {
    private MapView? _view;
    private FeatureLayer? _layer;

    private async Task GoToFeature(int index, Graphic feature, ActionColumnCallbackParametersNative native)
    {
        if (_view is not null)
        {
            await _view.GoTo(feature);
        }
    }
}
```

## Filter the table to the view's extent

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#property:FilterGeometry#1 hash: a6b3fe5d2807eeaf -->

```razor
@* ArcGIS watches view.stationary and assigns view.extent to viewModel.filterGeometry.
   GeoBlazor hands the new extent to the table whenever the view reports one. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="12" OnExtentChanged="OnExtentChanged">
    <FeatureTableWidget @ref="_table" Layer="@_layer" />
</MapView>

@code {
    private FeatureTableWidget? _table;
    private FeatureLayer? _layer;

    private async Task OnExtentChanged(Extent extent)
    {
        if (_table is not null)
        {
            await _table.SetFilterGeometry(extent);
        }
    }
}
```

## Hide fields from the table

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#property:HiddenFields#1 hash: 192e02c95fd05c0d -->

```razor
@* ArcGIS: hiddenFields: ["Primary_Type", "incident_date"]. GeoBlazor takes the same list as a parameter. *@
<FeatureTableWidget Layer="@_layer" HiddenFields="@(["Primary_Type", "incident_date"])" />
```

## Highlight features in the table

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#property:HighlightIds#1 hash: f2428c35f0685c47 -->

```csharp
var viewModel = new FeatureTableViewModel();

// ArcGIS pushes object ids into the highlightIds collection; GeoBlazor adds them and reads the set back.
await viewModel.AddToHighlightIds(new ObjectId(2), new ObjectId(3), new ObjectId(4));

IReadOnlyList<ObjectId>? highlighted = await viewModel.GetHighlightIds();
```

## Multiple sort with initial priorities

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#property:MultiSortEnabled#1 hash: 26b78b265747537e -->

```razor
@* initialSortPriority only counts when the column also has a direction, the same rule as in ArcGIS. *@
<FeatureTableWidget Layer="@_layer">
    <FeatureTableViewModel MultiSortEnabled="true">
        <TableTemplate>
            <FieldColumnTemplate FieldName="ObjectId" Direction="SortDirection.Asc" InitialSortPriority="1" />
            <FieldColumnTemplate FieldName="Name" Direction="SortDirection.Asc" InitialSortPriority="0" />
            <FieldColumnTemplate FieldName="Status" Direction="SortDirection.Asc" InitialSortPriority="2" />
        </TableTemplate>
    </FeatureTableViewModel>
</FeatureTableWidget>
```

## Build a table template in C#

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#property:TableTemplate#1 hash: 875bf8b993775573 -->

```csharp
// ArcGIS: new TableTemplate({ columnTemplates: [...] }) on the view model.
var tableTemplate = new TableTemplate(
[
    new FieldColumnTemplate { FieldName = "ObjectId", Direction = SortDirection.Asc, InitialSortPriority = 1 },
    new FieldColumnTemplate { FieldName = "NAME", Label = "Name", Direction = SortDirection.Asc, InitialSortPriority = 0 },
    new FieldColumnTemplate { FieldName = "STATUS", Label = "Status", Direction = SortDirection.Asc, InitialSortPriority = 2 }
]);

var viewModel = new FeatureTableViewModel { TableTemplate = tableTemplate };
```

## Filter the table by a time extent

<!-- key: dymaptic.GeoBlazor.Components.FeatureTableViewModel#property:TimeExtent#1 hash: 20b63824518c6edc -->

```razor
@* ArcGIS watches timeSlider.timeExtent with reactiveUtils. GeoBlazor reads the slider's extent and pushes it. *@
<FeatureTableWidget @ref="_table" Layer="@_layer" TimeExtent="@_timeExtent" />

@code {
    private FeatureTableWidget? _table;
    private FeatureLayer? _layer;
    private TimeExtent? _timeExtent;

    private async Task ApplySliderExtentAsync(TimeSliderWidget timeSlider)
    {
        _timeExtent = await timeSlider.GetTimeExtent();

        if (_table is not null)
        {
            await _table.SetTimeExtent(_timeExtent);
        }
    }
}
```
