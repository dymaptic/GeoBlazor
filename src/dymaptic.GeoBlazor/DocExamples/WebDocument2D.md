## Load all web map resources and ignore failures

<!-- key: dymaptic.GeoBlazor.Components.WebDocument2D#method:LoadAll#1 hash: b8d7589967452d77 -->

```csharp
// Load all resources but ignore if one or more of them failed to load.
try
{
    await webmap.LoadAll();
    Console.WriteLine("All loaded");
}
catch (Exception)
{
    // Ignore any failed resources.
}
```

## Load a web map and its basemap

<!-- key: dymaptic.GeoBlazor.Components.WebDocument2D#parameter:Load.Options#1 hash: 98973a824e582243 -->

```csharp
// Load the web map programmatically; the basemap's layers are created as part of the load.
WebDocument2D? loaded = await webmap.Load();

if (loaded?.Basemap is not null)
{
    Console.WriteLine($"Basemap layers: {loaded.Basemap.BaseLayers?.Count ?? 0}");
}
```

## Save the web map with the current view state

<!-- key: dymaptic.GeoBlazor.Components.WebDocument2D#parameter:Save.Options#1 hash: a848afb31321496d -->

```csharp
// ArcGIS: webmap.updateFrom(view).then(() => webmap.save()). GeoBlazor awaits both steps.
var view = new MapView();

await webmap.UpdateFrom(view);
PortalItem? saved = await webmap.Save();
```

## Save as a new web map

<!-- key: dymaptic.GeoBlazor.Components.WebDocument2D#parameter:SaveAs.Options#1 hash: 53f544c15e6898ea -->

```csharp
var webmap = new WebMap();
var view = new MapView();

// Use UpdateFrom to store the current view properties in the web map before saving it.
await webmap.UpdateFrom(view);

PortalItem? saved = await webmap.SaveAs(new PortalItem { Title = "New WebMap" });
```

## ThumbnailUrl

<!-- key: dymaptic.GeoBlazor.Components.WebDocument2D#property:ThumbnailUrl#1 hash: da25c2fd6e20efb8 -->

```csharp
// ArcGIS: webmap.updateFrom(view).then(() => webmap.save()). GeoBlazor awaits both steps.
var view = new MapView();

await webmap.UpdateFrom(view);
PortalItem? saved = await webmap.Save();
```
