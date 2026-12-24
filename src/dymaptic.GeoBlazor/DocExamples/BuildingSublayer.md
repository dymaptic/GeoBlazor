## Sublayer by model name

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSublayer#property:ModelName#1 hash: 01d44617f6f04e1f -->

```csharp
var buildingLayer = new BuildingSceneLayer(
    url: "https://tiles.arcgis.com/tiles/<your-org-id>/arcgis/rest/services/Building/SceneServer");

await buildingLayer.LoadAll();

// ArcGIS: allSublayers.find(sublayer => sublayer.modelName === "Doors").
// The model name is what identifies a building sublayer inside a scene service.
BuildingComponentSublayer? doors = buildingLayer.AllSublayers?
    .OfType<BuildingComponentSublayer>()
    .FirstOrDefault(sublayer => sublayer.ModelName == "Doors");

Console.WriteLine(doors?.Title);
```
