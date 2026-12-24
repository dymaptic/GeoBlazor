## Editor layer configuration

<!-- key: dymaptic.GeoBlazor.Model.EditorItem#class:EditorItem#1 hash: 1031dad1946a61a4 -->

```razor
@* ArcGIS: new Editor({ view, layerInfos: [{ layer, formTemplate }] }). GeoBlazor: the widget takes the view
   from the cascade and each layer's editable settings as an EditorLayerInfo child. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <FeatureLayer @ref="_featureLayer"
                      Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0" />
    </Map>
    <EditorWidget>
        <EditorLayerInfo Layer="@_featureLayer" FormTemplate="@_formTemplate" />
    </EditorWidget>
</MapView>

@code {
    private FeatureLayer? _featureLayer;

    private readonly FormTemplate _formTemplate = new(title: "Emergency information");
}
```

## Create an editor item without the widget

<!-- key: dymaptic.GeoBlazor.Model.EditorItem#class:EditorItem#2 hash: ca6350ce19d389e2 -->

```csharp
// ArcGIS: new EditorItem({ layer, layerInfo }) to read a layer's editing capabilities without the widget.
// GeoBlazor builds the same record from the layer and its EditorLayerInfo configuration.
var featureLayer = new FeatureLayer(
    "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

var editorItem = new EditorItem(
    Layer: featureLayer,
    LayerInfo: new EditorLayerInfo(featureLayer.Id) { Layer = featureLayer });

if (editorItem.Editable is true)
{
    // Disabled is init-only, so an item is created disabled rather than flipped afterwards.
    editorItem = new EditorItem(Disabled: true, Layer: featureLayer);
}
```
