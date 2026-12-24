## Editing disabled for one layer

<!-- key: dymaptic.GeoBlazor.Components.EditorViewModel#class:EditorViewModel#1 hash: 458c6db7e3c42441 -->

```razor
<MapView Longitude="-117.19" Latitude="34.05" Zoom="13">
    <Map>
        <FeatureLayer @ref="_featureLayer"
                      Url="https://services3.arcgis.com/GVgbJbqm8hXASVYi/arcgis/rest/services/Trailheads/FeatureServer/0" />
    </Map>
    @* ArcGIS: new Editor({ viewModel: { layerInfos: [{ layer, deleteEnabled: false }] } }).
       GeoBlazor renders each layer info as a child of the editor widget. *@
    @if (_featureLayer is not null)
    {
        <EditorWidget>
            <EditorLayerInfo LayerId="_featureLayer.Id" DeleteEnabled="false" />
        </EditorWidget>
    }
</MapView>

@code {
    private FeatureLayer? _featureLayer;
}
```

## Layer info with a form template and editing switches

<!-- key: dymaptic.GeoBlazor.Components.EditorViewModel#property:LayerInfos#1 hash: 2ed3ac12b2d32cca -->

```razor
<MapView Longitude="-117.19" Latitude="34.05" Zoom="13">
    <Map>
        <FeatureLayer @ref="_featureLayer"
                      Url="https://services3.arcgis.com/GVgbJbqm8hXASVYi/arcgis/rest/services/Trailheads/FeatureServer/0" />
    </Map>
    @if (_featureLayer is not null)
    {
        <EditorWidget>
            @* ArcGIS sets enabled, addEnabled, updateEnabled, and deleteEnabled on each layer info.
               All four default to true. *@
            <EditorLayerInfo LayerId="_featureLayer.Id"
                             Enabled="true"
                             AddEnabled="true"
                             UpdateEnabled="false"
                             DeleteEnabled="false">
                <FormTemplate>
                    <FieldElement FieldName="fulladdr" Label="Full Address" />
                </FormTemplate>
            </EditorLayerInfo>
        </EditorWidget>
    }
</MapView>

@code {
    private FeatureLayer? _featureLayer;
}
```

## Symbol for a created polyline

<!-- key: dymaptic.GeoBlazor.Components.EditorViewModel#event:SketchCreate#1 hash: e8cf842f52e77fd3 -->

```csharp
// ArcGIS: editor.on("sketch-create", evt => …). GeoBlazor raises the same event as a callback.
async Task OnSketchCreate(EditorSketchCreateEvent createEvent)
{
    if (createEvent.Detail is not EditorSketchCreateEventDetail detail
        || detail.Tool != SketchTool.Polyline)
    {
        return;
    }

    // Set the active polyline symbol while drawing.
    await detail.Graphic.SetSymbol(new SimpleLineSymbol(color: new MapColor("#ffffff")));
}
```

## Emphasize the feature being updated

<!-- key: dymaptic.GeoBlazor.Components.EditorViewModel#event:SketchUpdate#1 hash: 402c9fc856e57925 -->

```csharp
// ArcGIS: editor.on("sketch-update", evt => …). GeoBlazor raises the same event as a callback.
async Task OnSketchUpdate(EditorSketchUpdateEvent updateEvent)
{
    if (updateEvent.Detail is not EditorSketchUpdateEventDetail detail
        || detail.Tool != SketchTool.Polyline)
    {
        return;
    }

    // Thicken the line symbol of every feature being updated.
    foreach (Graphic graphic in detail.Graphics)
    {
        await graphic.SetSymbol(new SimpleLineSymbol(
            color: (graphic.Symbol as SimpleLineSymbol)?.Color,
            width: new Dimension(5)));
    }
}
```
