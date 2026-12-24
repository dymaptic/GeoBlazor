## The signed-in user's folders

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#method:FetchFolders#1 hash: 64cf75a718643c20 -->

```csharp
// ArcGIS: portalUser.fetchFolders() after the portal loads.
await portal.Load();

PortalFolder[]? folders = await portal.User!.FetchFolders();

foreach (PortalFolder folder in folders ?? [])
{
    string? title = folder.Title;
}
```

## The signed-in user's groups

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#method:FetchGroups#1 hash: a3c7ec74bc687ac2 -->

```csharp
// ArcGIS: portal.user.fetchGroups() after the portal loads.
await portal.Load();

PortalGroup[]? groups = await portal.User!.FetchGroups();
```

## The signed-in user's items

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#method:FetchItems#1 hash: 7ff2814fe2641074 -->

```csharp
// ArcGIS: portal.user.fetchItems(), which pages from a start index.
FetchItemsResult? fetchItemsResult = await portal.User!.FetchItems();

double? nextStart = fetchItemsResult?.NextStart;
```

## Items in the user's recycle bin

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#method:FetchItems#2 hash: f81ba9d788de3664 -->

```csharp
// ArcGIS: fetchItems({ inRecyclebin: true, includeSubfolderItems: true }).
FetchItemsResult? fetchItemsResult = await portal.User!.FetchItems(
    inRecycleBin: true,
    includeSubfolderItems: true);
```

## Delete one item from the user's content

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#parameter:DeleteItem.PermanentDelete#1 hash: 95af0bf2e9963c4c -->

```csharp
// ArcGIS: portal.user.deleteItem(portalItem). Without permanentDelete the item goes to the
// recycle bin when the portal supports it.
var portalItem = new PortalItem(portalItemId: "affa021c51944b5694132b2d61fe1057");

await portal.User!.DeleteItem(portalItem);
```

## Delete several items permanently

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#parameter:DeleteItems.PermanentDelete#1 hash: 172f6c2f57b3b2ce -->

```csharp
// ArcGIS: portal.user.deleteItems(itemArray, true).
PortalItem[] items = [portalItem1, portalItem2, portalItem3];

DeleteItemsResult[]? results = await portal.User!.DeleteItems(items, permanentDelete: true);

foreach (DeleteItemsResult result in results ?? [])
{
    if (result.Success != true)
    {
        Error? error = result.Error;
    }
}
```

## Restore an item to the root folder

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#parameter:RestoreItem.Folder#1 hash: a5365f57df70056b -->

```csharp
// ArcGIS: portal.user.restoreItem(portalItem), which returns it to the root folder.
var portalItem = new PortalItem(portalItemId: "affa021c51944b5694132b2d61fe1057");

await portal.User!.RestoreItem(portalItem);
```

## Restore an item to a named folder

<!-- key: dymaptic.GeoBlazor.Components.PortalUser#parameter:RestoreItem.Folder#2 hash: 37203e76000991fb -->

```csharp
// The folder can be a folder id string or a PortalFolder object.
var portalItem = new PortalItem(portalItemId: "affa021c51944b5694132b2d61fe1057");
const string portalFolder = "6bbff8b7f2b54c628603135b72f9cb55";

await portal.User!.RestoreItem(portalItem, portalFolder);
```
