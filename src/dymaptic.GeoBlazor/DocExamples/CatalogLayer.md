## Catalog layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogLayer#class:CatalogLayer#1 hash: 13c7107444f5e670 -->

```razor
<MapView Longitude="-122" Latitude="47" Zoom="8">
    <Map>
        @* The catalog reads its footprints from a feature service root, not a layer index. *@
        <CatalogLayer Url="https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer" />
    </Map>
</MapView>
```

## Create a catalog layer in code

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogLayer#property:Url#1 hash: c6017069bfe6332b -->

```csharp
// The URL is a feature service root; the catalog reads its footprints from the service.
var layer = new CatalogLayer(url: "https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer");
```

## Catalog layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogLayer#class:CatalogLayer#2 hash: 16f4e75512cde2d3 -->

```razor
@* The portal item id replaces the service URL as the layer's source. *@
<MapView Longitude="-122" Latitude="47" Zoom="8">
    <Map>
        <CatalogLayer>
            <PortalItem PortalItemId="3a9938eab3a3483f88d20b9269f0c098" />
        </CatalogLayer>
    </Map>
</MapView>
```

## OutFields on a catalog layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogLayer#property:OutFields#3 hash: 0e125ffc6e10e9ed -->

```razor
@* The ArcGIS sample fetches the layer from a loaded web map to set outFields. In GeoBlazor the
   catalog layer's own OutFields carries the fields for it and for its footprint layer. *@
<CatalogLayer Url="https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer"
              OutFields="@(["*"])" />
```

## Popup template built from the footprint fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogLayer#property:Fields#1 hash: 83638a4bfd6074b3 -->

```csharp
var catalogLayer = new CatalogLayer(url: "https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer");

await catalogLayer.Load();

// ArcGIS loops over footprintLayer.fields to build a fieldInfos array. GeoBlazor maps the
// footprint layer's own fields.
CatalogFootprintLayer? footprintLayer = catalogLayer.FootprintLayer;

if (footprintLayer is null)
{
    return;
}

footprintLayer.PopupTemplate = new PopupTemplate
{
    Title = catalogLayer.Title,
    FieldInfos = footprintLayer.Fields?.Select(field => new FieldInfo(field.Name)).ToList()
};
```

## Add a layer from a clicked footprint

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogLayer#property:FootprintLayer#1 hash: 521059d1df5df362 -->

```razor
@* ArcGIS watches view.popup's trigger-action with reactiveUtils. GeoBlazor raises
   PopupWidget.OnTriggerAction instead. *@
<MapView Longitude="-122" Latitude="47" Zoom="8">
    <Map>
        <CatalogLayer @ref="_catalogLayer"
                      Url="https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer" />
    </Map>
    <PopupWidget @ref="_popup" OnTriggerAction="OnTriggerAction" />
</MapView>

@code {
    private CatalogLayer? _catalogLayer;
    private PopupWidget? _popup;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || _catalogLayer is null)
        {
            return;
        }

        await _catalogLayer.Load();

        CatalogFootprintLayer? footprintLayer = _catalogLayer.FootprintLayer;

        if (footprintLayer is null)
        {
            return;
        }

        // ArcGIS assigns footprintLayer.popupTemplate with fields content and a button action.
        footprintLayer.PopupTemplate = new PopupTemplate
        {
            Title = _catalogLayer.Title,
            FieldInfos = footprintLayer.Fields?.Select(field => new FieldInfo(field.Name)).ToList(),
            Actions =
            [
                new ActionButton { ActionId = "add-layer", Title = "Add layer", Icon = "add-layer" }
            ]
        };
    }

    private async Task OnTriggerAction(ActionEvent triggerEvent)
    {
        if (triggerEvent.Action.ActionId != "add-layer" || _popup is null || _catalogLayer is null)
        {
            return;
        }

        Graphic? footprint = await _popup.GetSelectedFeature();

        if (footprint is not null)
        {
            // ArcGIS: map.layers.push(sublayer). GeoBlazor: add the layer to the Map's Layers parameter.
            Layer? itemLayer = await _catalogLayer.CreateLayerFromFootprint(footprint);
        }
    }
}
```

## Create a layer from a footprint feature

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogLayer#parameter:CreateLayerFromFootprint.Footprint#1 hash: a57653b11e2003f4 -->

```csharp
var catalogLayer = new CatalogLayer(url: "https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer");

// The footprint is the feature the user clicked: popupWidget.GetSelectedFeature() on the popup
// the view renders.
Graphic? footprint = await popupWidget.GetSelectedFeature();

if (footprint is not null)
{
    // Builds the catalog item's own layer from its footprint feature.
    Layer? itemLayer = await catalogLayer.CreateLayerFromFootprint(footprint);
}
```
