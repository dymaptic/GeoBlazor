## React to an action

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeaturesNextWidget#event:TriggerAction#1 hash: 404a81de399ae64a -->

```razor
@* ArcGIS listens for arcgisTriggerAction on the element. GeoBlazor raises OnTriggerAction with the same
   action and item. *@
<FeaturesNextWidget OnTriggerAction="OnTriggerAction" />

@code {
    private async Task OnTriggerAction(LayerListTriggerActionEvent actionEvent)
    {
        if (actionEvent.Action.ActionId == "zoom-out")
        {
            // Zoom out two levels from the current view.
            await view.GoTo(new CenterOptions3D(center: await view.GetCenter(),
                zoom: (await view.GetZoom()) - 2));
        }
    }
}
```

## Open the component at the click location

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeaturesNextWidget#property:Open#1 hash: 494366114948f622 -->

```razor
<MapView @ref="view" Longitude="-118" Latitude="34" Zoom="10" OnViewClick="OnClick">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <FeaturesNextWidget @ref="features" />
</MapView>

@code {
    private MapView? view;
    private FeaturesNextWidget? features;

    private void OnClick(ClickEvent clickEvent)
    {
        Point mapPoint = clickEvent.MapPoint;
        features!.Location = mapPoint;
        features.Heading = "You clicked here";
        features.Content = $"Latitude: {mapPoint.Latitude:F3}, Longitude: {mapPoint.Longitude:F3}";
        features.Open = true;
    }
}
```

## Heading

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeaturesNextWidget#property:Heading#1 hash: 5eb58f921c001235 -->

```razor
@* A selected feature's PopupTemplate title still overrides this heading. *@
<FeaturesNextWidget Heading="Population by zip codes in Southern California" />
```

## Features with popup templates

<!-- key: dymaptic.GeoBlazor.Components.Widgets.FeaturesNextWidget#property:Features#1 hash: ea5f6be3a21678c1 -->

```csharp
// Each graphic needs its own PopupTemplate, because the component takes its content and title from them.
var popupTemplate = new PopupTemplate(title: "Results title", content: "Results: {ATTRIBUTE_NAME}");
var graphics = new List<Graphic>();

for (int index = 0; index < 5; index++)
{
    graphics.Add(new Graphic(popupTemplate: popupTemplate));
}

features.Features = graphics;
```
