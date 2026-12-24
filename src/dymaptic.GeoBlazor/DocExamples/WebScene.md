## Web scene from a portal item

<!-- key: dymaptic.GeoBlazor.Components.WebScene#class:WebScene#1 hash: e3fa900418272bb3 -->

```razor
<SceneView Class="map-view">
    @* The portal item id replaces the scene's own properties as its source. *@
    <WebScene>
        <PortalItem PortalItemId="affa021c51944b5694132b2d61fe1057" />
    </WebScene>
</SceneView>
```

## Web scene in a scene view

<!-- key: dymaptic.GeoBlazor.Components.WebScene#class:WebScene#3 hash: cc489629618384fe -->

```razor
@* ArcGIS: new SceneView({ map: scene }). GeoBlazor renders the WebScene as the view's child. *@
<SceneView Class="map-view">
    <WebScene>
        <PortalItem PortalItemId="affa021c51944b5694132b2d61fe1057" />
    </WebScene>
</SceneView>
```

## Wait until the scene and the view are ready

<!-- key: dymaptic.GeoBlazor.Components.WebScene#class:WebScene#4 hash: 949f96a661506e62 -->

```csharp
var scene = new WebScene();
var view = new SceneView();

// ArcGIS: scene.when(…). GeoBlazor awaits the same load step.
await scene.Load();
// All layers and the basemap have been created.

// ArcGIS: view.when(…). GeoBlazor awaits the view's ready callback.
await view.ViewOnReady();
// All layer and basemap resources have been loaded and are ready to be displayed.
```

## Save a web scene to a portal

<!-- key: dymaptic.GeoBlazor.Components.WebScene#class:WebScene#5 hash: 21e274cbbd6a0d44 -->

```csharp
// ArcGIS: portal.load() then webscene.saveAs({ title, portal }). GeoBlazor carries both the portal
// and the title on the PortalItem it saves to.
var scene = new WebScene();
await scene.Load();

PortalItem? saved = await scene.SaveAs(new PortalItem
{
    Title = "My Scene",
    Portal = new Portal(url: "https://myportal.arcgis.com/")
});
```

## Load all scene resources and ignore failures

<!-- key: dymaptic.GeoBlazor.Components.WebScene#method:LoadAll#1 hash: f26f8b685f7c8d31 -->

```csharp
// Load all resources but ignore if one or more of them failed to load.
var webScene = new WebScene();

try
{
    await webScene.LoadAll();
    Console.WriteLine("All loaded");
}
catch (Exception)
{
    // Ignore any failed resources.
}
```

## Save the scene with the current view state

<!-- key: dymaptic.GeoBlazor.Components.WebScene#method:Save#1 hash: 72eee5c71101e4af -->

```csharp
// Store the current view properties in the scene before saving it.
var scene = new WebScene();
var view = new SceneView();

await scene.UpdateFrom(view);
PortalItem? saved = await scene.Save();
```

## Load the scene and its basemap

<!-- key: dymaptic.GeoBlazor.Components.WebScene#parameter:Load.Options#1 hash: 341c52fd59021d08 -->

```csharp
// Load the scene programmatically; the basemap's layers are created as part of the load.
var scene = new WebScene();
WebScene? loaded = await scene.Load();

if (loaded?.Basemap is not null)
{
    Console.WriteLine($"Basemap layers: {loaded.Basemap.BaseLayers?.Count ?? 0}");
}
```

## Save as a new portal item

<!-- key: dymaptic.GeoBlazor.Components.WebScene#parameter:SaveAs.Options#1 hash: 22713b8d2c5af38c -->

```csharp
// ArcGIS: scene.saveAs({ title }). GeoBlazor saves to a PortalItem, so the title lives there.
var scene = new WebScene();

PortalItem? saved = await scene.SaveAs(new PortalItem { Title = "New WebScene" });
```

## Save as a new portal item from the current view

<!-- key: dymaptic.GeoBlazor.Components.WebScene#parameter:SaveAs.Options#2 hash: 0ce82fdbcf0a16a7 -->

```csharp
var scene = new WebScene();
var view = new SceneView();

// Use UpdateFrom in case the web scene is displayed in a view, so the current view properties
// are stored in the scene before it is saved.
await scene.UpdateFrom(view);
PortalItem? saved = await scene.SaveAs(new PortalItem { Title = "New WebScene" });
```

## Read the scene thumbnail URL

<!-- key: dymaptic.GeoBlazor.Components.WebScene#property:ThumbnailUrl#1 hash: 7f388e801dfb7b24 -->

```csharp
// ArcGIS reads scene.thumbnailUrl after updateFrom(view). GeoBlazor exposes the same value, plus an
// awaited getter that refreshes it from the rendered scene.
var scene = new WebScene();
var view = new SceneView();

await scene.UpdateFrom(view);
string? thumbnailUrl = await scene.GetThumbnailUrl();
```
