## Load all sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#method:LoadAll#1 hash: 92f83aa3df2b34cd -->

```csharp
var buildingLayer = new BuildingSceneLayer(url: "https://tiles.arcgis.com/tiles/<your-org-id>/arcgis/rest/services/Building/SceneServer");

// ArcGIS reads allSublayers after loadAll resolves; GeoBlazor awaits both.
await buildingLayer.LoadAll();

foreach (BuildingComponentSublayer sublayer
         in buildingLayer.AllSublayers?.OfType<BuildingComponentSublayer>() ?? [])
{
    Console.WriteLine(sublayer.Title);
}
```

## Scene service version

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:Version#1 hash: b7ae64660e5f8f3f -->

```csharp
var buildingLayer = new BuildingSceneLayer(url: "https://tiles.arcgis.com/tiles/<your-org-id>/arcgis/rest/services/Building/SceneServer");

// ArcGIS reads layer.version.versionString; GeoBlazor awaits the same object.
SceneServiceVersion? version = await buildingLayer.GetVersion();
Console.WriteLine(version?.VersionString);
```

## Building scene layer from a scene service

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#class:BuildingSceneLayer#1 hash: d8ee4817ba3586fa -->

```razor
<SceneView Zoom="1" Latitude="34.0561" Longitude="-117.1957">
    <Map>
        @* A building scene layer draws in a 3D scene view; the url points at the whole building. *@
        <BuildingSceneLayer Url="https://tiles.arcgis.com/tiles/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Esri_Admin_Building/SceneServer"
                            Title="Administration Building, Redlands - Building Scene Layer" />
    </Map>
</SceneView>
```

## Every building sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:AllSublayers#1 hash: feb872af46848a29 -->

```csharp
var buildingLayer = new BuildingSceneLayer(
    url: "https://tiles.arcgis.com/tiles/<your-org-id>/arcgis/rest/services/Building/SceneServer");

await buildingLayer.LoadAll();

// AllSublayers flattens the building's component, discipline and overview sublayers into one list.
foreach (BuildingSublayer sublayer in buildingLayer.AllSublayers?.OfType<BuildingSublayer>() ?? [])
{
    Console.WriteLine(sublayer.Title);
}
```

## Floor filter

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:Filters#1 hash: c6ba4408aa75f669 -->

```csharp
// A filter block is one SQL expression; a building filter groups them.
var floorFilter = new BuildingFilter
{
    FilterBlocks = [new BuildingFilterBlock { FilterExpression = "BldgLevel = 3" }]
};

buildingLayer.Filters = [floorFilter];

// ActiveFilterId names the filter the layer applies; ArcGIS calls it filter.id.
buildingLayer.ActiveFilterId = floorFilter.BuildingFilterId;
```

## Out fields on every sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:OutFields#1 hash: 515b24a32b02ee46 -->

```csharp
// Each sublayer requests the same three attribute fields from the service.
foreach (BuildingComponentSublayer sublayer
         in buildingLayer.AllSublayers?.OfType<BuildingComponentSublayer>() ?? [])
{
    sublayer.OutFields = ["CreatedPhase", "DemolishedPhase", "BldgLevel"];
}
```

## Save a copy as a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#parameter:SaveAs.Options#1 hash: d8de53c572d10723 -->

```csharp
// ArcGIS: await layer.saveAs(portalItem). GeoBlazor takes the target portal item and returns the saved item.
PortalItem? saved = await buildingLayer.SaveAs(new PortalItem { Title = "Administration Building" });

Console.WriteLine(saved?.PortalItemId);
```

## Scene service layer id

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:SceneServiceLayerId#1 hash: 912399695de1921f -->

```razor
@* ArcGIS calls this layerId. It selects the third layer of the scene service the portal item holds. *@
<BuildingSceneLayer SceneServiceLayerId="2">
    <PortalItem PortalItemId="73df987984b24094b848d580eb83b0fb" />
</BuildingSceneLayer>
```

## Scene service layer id defaults to zero

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:SceneServiceLayerId#2 hash: 04b644f6bf5764a8 -->

```csharp
// With no layer id, the first layer (index 0) of the portal item's scene service is used.
var layer = new BuildingSceneLayer
{
    PortalItem = new PortalItem { PortalItemId = "73df987984b24094b848d580eb83b0fb" }
};
```

## Scene service layer id with a service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:SceneServiceLayerId#3 hash: 3f5d1736f82cd435 -->

```csharp
// The URL stops at the scene service root, and the layer id picks the layer inside it.
var layer = new BuildingSceneLayer
{
    Url = "https://scenesampleserverdev.arcgis.com/arcgis/rest/services/Hosted/DevA_Trees/SceneServer",
    SceneServiceLayerId = 0
};
```

## Scene service layer id in the URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:SceneServiceLayerId#4 hash: 5ed4731585906069 -->

```csharp
// The trailing /layers/0 in the URL names the same layer the previous snippet selects separately.
var layer = new BuildingSceneLayer
{
    Url = "https://scenesampleserverdev.arcgis.com/arcgis/rest/services/Hosted/DevA_Trees/SceneServer/layers/0"
};
```

## Summary statistics

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:SummaryStatistics#1 hash: 20732fffe970da5b -->

```csharp
await buildingLayer.Load();

// The statistics load separately from the layer, so GeoBlazor reads them through an awaited getter.
BuildingSummaryStatistics? statistics = await buildingLayer.GetSummaryStatistics();

foreach (BuildingFieldStatistics field in statistics?.Fields ?? [])
{
    Console.WriteLine(field.FieldName);
}
```

## Url of a scene service

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:Url#1 hash: 679433c9f828e890 -->

```csharp
// A scene service on ArcGIS Server; the trailing /layers/0 names the layer inside it.
var sceneLayer = new BuildingSceneLayer
{
    Url = "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer/layers/0"
};
```

## Url of a scene service root

<!-- key: dymaptic.GeoBlazor.Components.Layers.BuildingSceneLayer#property:Url#2 hash: a6debbc4f8405d32 -->

```csharp
// The URL may stop at the service root; SceneServiceLayerId then names the layer, as layerId does in ArcGIS.
var layer = new BuildingSceneLayer
{
    Url = "https://scenesampleserverdev.arcgis.com/arcgis/rest/services/Hosted/DevA_Trees/SceneServer",
    SceneServiceLayerId = 0
};
```
