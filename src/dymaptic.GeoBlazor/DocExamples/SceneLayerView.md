## Highlight with custom options

<!-- key: dymaptic.GeoBlazor.Components.SceneLayerView#parameter:Highlight.Options#1 hash: e226bf51dc95dd79 -->

```csharp
// ArcGIS: view.highlights.push({ name, color, … }) then layerView.highlight(features, options).
// GeoBlazor: name a highlight definition on the view and pass that name to Highlight.
// GeoBlazor has no view.GetLayerView, so the layer view arrives on the view's LayerViewCreate event.
SceneLayerView? layerView = null;
ResourceHandle? highlight = null;

Task OnLayerViewCreate(LayerViewCreateEvent e)
{
    if (e.LayerView is SceneLayerView sceneLayerView)
    {
        layerView = sceneLayerView;
    }

    return Task.CompletedTask;
}

async Task HighlightOaksAsync()
{
    var sceneLayer = new SceneLayer(
        url: "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Trees/SceneServer/layers/0");

    // Query for particular features in the layer and highlight them with the specified options.
    Query? query = await sceneLayer.CreateQuery();
    query!.Where = "type = 'Quercus'";

    FeatureSet? result = await sceneLayer.QueryFeatures(query);

    if (layerView is null || result?.Features is null)
    {
        return;
    }

    // Remove any previous highlight, if it exists.
    if (highlight is not null)
    {
        await highlight.Remove();
    }

    // Apply the "oaks" highlight options to the corresponding tree features.
    // The name references a highlight definition configured on the view.
    highlight = await layerView.Highlight(result.Features, name: "oaks");
}
```
