## Query the layer view once it stops updating

<!-- key: dymaptic.GeoBlazor.Components.LayerView#property:Updating#1 hash: c9b5de50d47ea9b0 -->

```csharp
// ArcGIS waits with reactiveUtils.whenOnce(() => !layerView.updating) before querying.
// GeoBlazor has no reactiveUtils watcher: read Updating, and await the query, which resolves
// once the layer view has settled.
if (_layerView.Updating is not true)
{
    Query query = await _featureLayer.CreateQuery();
    query.Geometry = _view.Extent;
    FeatureSet? result = await _featureLayerView.QueryFeatures(query);
}
```
