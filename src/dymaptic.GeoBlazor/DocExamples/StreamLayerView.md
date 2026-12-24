## Query latest observations

<!-- key: dymaptic.GeoBlazor.Components.StreamLayerView#parameter:QueryLatestObservations.Options#1 hash: d21404e1652f0bfa -->

```csharp
var layer = new StreamLayer("https://host.com/arcgis/rest/services/StreamService/StreamServer");

// ArcGIS: view.whenLayerView(layer). GeoBlazor: WhenLayerView returns the view.
StreamLayerView? layerView = await view.WhenLayerView(layer);

// Wait for the layer view to finish updating (GeoBlazor doesn't use reactiveUtils; poll or wait).
// Then query the latest observations.
FeatureSet? results = await layerView.QueryLatestObservations();

foreach (Graphic feature in results?.Features ?? [])
{
    Console.WriteLine($"Feature: {feature.Id}");
}
```
