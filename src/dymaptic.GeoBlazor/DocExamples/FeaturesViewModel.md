## Trigger action on the features widget

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#event:TriggerAction#1 hash: bf4160f3a722563d -->

```razor
@* ArcGIS: a reactiveUtils listener on "trigger-action". GeoBlazor: the OnTriggerAction callback. *@
<MapView @ref="_view" Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map />
    <FeaturesWidget Actions="@_actions" OnTriggerAction="OnTriggerAction" />
</MapView>

@code {
    private MapView? _view;

    private readonly IReadOnlyList<ActionBase> _actions =
    [
        new ActionButton(title: "Zoom out", actionId: "zoom-out", icon: "magnifying-glass"),
        new ActionButton(title: "Delete Feature", actionId: "delete-feature-action", icon: "trash")
    ];

    private async Task OnTriggerAction(ActionEvent triggerEvent)
    {
        if (triggerEvent.Action.ActionId == "zoom-out")
        {
            // ArcGIS: view.goTo({ center: view.center, zoom: view.zoom - 2 }).
            await _view!.SetZoom((await _view.GetZoom() ?? 0) - 2);
        }
    }
}
```

## Trigger action on the popup

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#event:TriggerAction#2 hash: 7a0e4becae675188 -->

```razor
@* ArcGIS pushes the action into view.popup.actions; GeoBlazor renders ActionButton children of PopupWidget. *@
<MapView @ref="_view" Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map />
    <PopupWidget OnTriggerAction="OnTriggerAction">
        <ActionButton Title="Zoom out" ActionId="zoom-out" Icon="magnifying-glass-minus" />
    </PopupWidget>
</MapView>

@code {
    private MapView? _view;

    private async Task OnTriggerAction(ActionEvent triggerEvent)
    {
        if (triggerEvent.Action.ActionId == "zoom-out")
        {
            await _view!.SetZoom((await _view.GetZoom() ?? 0) - 2);
        }
    }
}
```

## Trigger action wired in code

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#event:TriggerAction#3 hash: 6c3b08874f0bca69 -->

```csharp
// ArcGIS: reactiveUtils.on(() => view.popup?.popupViewModel, "trigger-action", …).
// GeoBlazor raises the same event on the PopupWidget; OnTriggerActionFunction wires it without markup.
popupWidget.OnTriggerActionFunction = ZoomOutOnTrigger;

await popupWidget.AddToActions(new ActionButton("Zoom out",
    actionId: "zoom-out",
    icon: "magnifying-glass-minus"));

async Task ZoomOutOnTrigger(ActionEvent triggerEvent)
{
    if (triggerEvent.Action.ActionId == "zoom-out")
    {
        await mapView.SetZoom((await mapView.GetZoom() ?? 0) - 2);
    }
}
```

## Fetch the features under a click

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#method:FetchFeatures#1 hash: 5b72943ad8c64d29 -->

```csharp
// ArcGIS: viewModel.fetchFeatures(event.screenPoint).then(…). GeoBlazor awaits the same call.
async Task OnClick(ClickEvent click)
{
    FetchPopupFeaturesResult? result = await featuresViewModel.FetchFeatures(
        new ScreenPoint(click.X, click.Y));

    // AllGraphicsPromise holds the features the popup can display.
    Graphic? graphic = result?.AllGraphicsPromise.FirstOrDefault();

    Console.WriteLine(graphic is null
        ? "No features at the click location."
        : $"Feature {graphic.Attributes["name"]}");
}
```

## Open at a click with a title and content

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#parameter:Open.Options#1 hash: 6b0310d0a684e607 -->

```csharp
// ArcGIS: viewModel.open({ location, title, content }). GeoBlazor sets the same values as
// properties on the view model, then calls Open.
featuresViewModel.Location = click.MapPoint;
featuresViewModel.Title = "You clicked here";
featuresViewModel.Content = "This is a point of interest";

await featuresViewModel.Open();
```

## Open the popup with the features at a location

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#parameter:Open.Options#2 hash: f536e5c32603b62c -->

```csharp
// ArcGIS: view.popup.viewModel.open({ location, fetchFeatures: true }).
// GeoBlazor: the view's OpenPopup takes the same open options.
await mapView.OpenPopup(new ViewPopupOpenOptions
{
    Location = click.MapPoint,
    FetchFeatures = true
});
```

## Open the popup and move it to the selected feature

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#parameter:Open.Options#3 hash: 9d834bc74abc30be -->

```csharp
// GeoBlazor: updateLocationEnabled is the UpdateLocationEnabled open option.
await mapView.OpenPopup(new ViewPopupOpenOptions
{
    Title = "You clicked here",
    Content = "This is a point of interest",
    UpdateLocationEnabled = true
});
```

## Open the widget with a list of graphics

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#parameter:Open.Options#4 hash: b229da13cd83f4ff -->

```csharp
// ArcGIS: featuresWidget.viewModel.open({ features }). GeoBlazor: the view's OpenPopup takes them.
// Each graphic needs a PopupTemplate for the popup to render it.
await mapView.OpenPopup(new ViewPopupOpenOptions
{
    Features = graphics.ToArray()
});
```

## Add a custom action

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:Actions#1 hash: 6aea7da4c6697469 -->

```csharp
// ArcGIS: viewModel.actions.push(new ActionButton(…)). GeoBlazor awaits AddToActions.
var zoomOutAction = new ActionButton("Zoom out",
    actionId: "zoom-out",
    icon: "magnifying-glass-minus");

await featuresViewModel.AddToActions(zoomOutAction);
await popupWidget.AddToActions(zoomOutAction);
```

## Browse a cluster instead of the single feature

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:BrowseClusterEnabled#1 hash: 24b0341e6dcc89fc -->

```csharp
// ArcGIS: viewModel.browseClusterEnabled = viewModel.selectedFeature?.isAggregate.
Graphic? selectedFeature = await featuresViewModel.GetSelectedFeature();

featuresViewModel.BrowseClusterEnabled = selectedFeature?.IsAggregate;
```

## Content shown when no template overrides it

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:Content#1 hash: 4d3989aeb7a4b834 -->

```csharp
// ArcGIS: viewModel.content = "…". GeoBlazor converts the string to FeaturesContent implicitly.
featuresViewModel.Content = "Click a feature on the map to view its attributes";
```

## Open with a list of graphics

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:Features#1 hash: 4859f68ec8b76774 -->

```csharp
// Every graphic handed to Features needs a PopupTemplate of its own.
var popupTemplate = new PopupTemplate(title: "Results title")
{
    StringContent = "Results: {ATTRIBUTE_NAME}"
};

var graphic = new Graphic(new Point(-118.805, 34.027), popupTemplate: popupTemplate);

featuresViewModel.Features = [graphic];
```

## Hide the built-in actions

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:IncludeDefaultActions#1 hash: c57e6ff86a90d683 -->

```csharp
// Removes the default actions, leaving only the custom ones.
featuresViewModel.IncludeDefaultActions = false;
```

## Place the popup at the view center

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:Location#1 hash: a0f0f75196007c22 -->

```csharp
// ArcGIS: view.popup.viewModel.location = view.center; view.popup.visible = true.
popupWidget.Location = await mapView.GetCenter();
popupWidget.Visible = true;
```

## Place the popup where the user clicks

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:Location#2 hash: 22bf808e435d7530 -->

```csharp
// ArcGIS: a click listener sets view.popup.viewModel.location. GeoBlazor's MapView.OnViewClick
// hands the map point to the same handler.
void OnClick(ClickEvent click)
{
    popupWidget.Location = click.MapPoint;
    popupWidget.Visible = true;
}
```

## Title unless a template overrides it

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:Title#1 hash: 317d7d8cf9d3bbda -->

```csharp
featuresViewModel.Title = "Population by zip codes in Southern California";
```

## Zoom factor for the zoom action

<!-- key: dymaptic.GeoBlazor.Components.FeaturesViewModel#property:ZoomFactor#1 hash: be3f9bedbf339748 -->

```csharp
// Restricts the zooming to two levels (LODs) per click of the zoom action.
featuresViewModel.ZoomFactor = 2;
```
