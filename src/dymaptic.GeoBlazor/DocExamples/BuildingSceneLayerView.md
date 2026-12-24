## Query every loaded feature

<!-- key: dymaptic.GeoBlazor.Components.BuildingSceneLayerView#class:BuildingSceneLayerView#1 hash: c69f2c1fde919859 -->

```csharp
// ArcGIS: view.whenLayerView(buildingSceneLayer).then(buildingSceneLayerView => …). GeoBlazor hands
// the view to the layer's OnLayerViewCreate handler.
IReadOnlyList<BuildingComponentSublayerView>? sublayerViews = await buildingSceneLayerView.GetSublayerViews();

foreach (BuildingComponentSublayerView sublayerView in sublayerViews ?? [])
{
    Query? query = await sublayerView.CreateQuery();
    FeatureSet? result = await sublayerView.QueryFeatures(query);

    foreach (Graphic feature in result?.Features ?? [])
    {
        Console.WriteLine(feature.Attributes["FamilyType"]);
    }
}
```

## Named highlight options

<!-- key: dymaptic.GeoBlazor.Components.BuildingSceneLayerView#parameter:Highlight.Options#1 hash: 3c65fc2ae23128fe -->

```csharp
// ArcGIS: view.highlights.push({ name: "selection", color: "red" }). GeoBlazor awaits the setter.
await arcgisScene.SetHighlights([new HighlightOptions { Name = "selection", Color = new MapColor("red") }]);

// ArcGIS: layerView.highlight(graphic, { name: "selection" }). The name picks the option set above.
if (previousHighlight is not null)
{
    await previousHighlight.Remove();
}

previousHighlight = await buildingSceneLayerView.Highlight([graphic], "selection");
```

## Sublayer views

<!-- key: dymaptic.GeoBlazor.Components.BuildingSceneLayerView#property:SublayerViews#1 hash: 75e244db7cd628fe -->

```csharp
// ArcGIS reads buildingSceneLayerView.sublayerViews. GeoBlazor has the property and an awaited getter.
IReadOnlyList<BuildingComponentSublayerView>? sublayerViews = await buildingSceneLayerView.GetSublayerViews();

foreach (BuildingComponentSublayerView sublayerView in sublayerViews ?? [])
{
    Console.WriteLine(sublayerView.Sublayer?.Title);
}
```
