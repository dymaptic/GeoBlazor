## Portal item from a portal

<!-- key: dymaptic.GeoBlazor.Components.Portal#class:Portal#1 hash: 69cedba19a0100be -->

```csharp
// ArcGIS autocasts the portal inside the portal item. GeoBlazor builds both records.
var portal = new Portal(url: "https://thePortalUrl");

var portalItem = new PortalItem(
    portalItemId: "e691172598f04ea8881cd2a4adaa45ba",
    portal: portal);
```

## Portal item from one of two portals

<!-- key: dymaptic.GeoBlazor.Components.Portal#class:Portal#2 hash: b66214b9165a14c0 -->

```csharp
// Each portal is its own instance, and the item names the one it belongs to.
var portalA = new Portal(url: "https://www.exampleA.com/arcgis");
var portalB = new Portal(url: "https://www.exampleB.com/arcgis");

var item = new PortalItem(
    portalItemId: "e691172598f04ea8881cd2a4adaa45ba",
    portal: portalA);

await item.Load();
```

## Sign in and query the portal

<!-- key: dymaptic.GeoBlazor.Components.Portal#class:Portal#3 hash: c884da68b508ce59 -->

```csharp
// ArcGIS sets authMode = "immediate", so the user is signed in once the portal loads.
var portal = new Portal(authMode: AuthMode.Immediate);
await portal.Load();

var queryParams = new PortalQueryParams(
    Query: $"owner:{portal.User?.Username}",
    SortField: PortalGroupSortField.NumViews,
    SortOrder: PortalQuerySortOrder.Desc,
    Num: 20);

PortalQueryResult? results = await portal.QueryItems(queryParams);
```

## Featured groups

<!-- key: dymaptic.GeoBlazor.Components.Portal#method:FetchFeaturedGroups#1 hash: 14959f94347b4658 -->

```csharp
// ArcGIS: portal.fetchFeaturedGroups() then group.fetchMembers().
PortalGroup[]? groups = await portal.FetchFeaturedGroups();

foreach (PortalGroup group in groups ?? [])
{
    Members? members = await group.FetchMembers();
}
```

## Basemaps from a portal group query

<!-- key: dymaptic.GeoBlazor.Components.Portal#parameter:FetchBasemaps.Options#1 hash: 73a664fe9d4fb65e -->

```csharp
// ArcGIS: portal.fetchBasemaps('title:"Cloud Creek Basemaps" AND owner:jsmith').
Basemap[]? basemaps = await portal.FetchBasemaps(
    basemapGalleryGroupQuery: "title:\"Cloud Creek Basemaps\" AND owner:jsmith");
```

## Category schema

<!-- key: dymaptic.GeoBlazor.Components.Portal#parameter:FetchCategorySchema.Options#1 hash: f787223c5d7ec1cc -->

```csharp
// ArcGIS: portal.fetchCategorySchema().
string[]? schemas = await portal.FetchCategorySchema();
```

## Classification schema

<!-- key: dymaptic.GeoBlazor.Components.Portal#parameter:FetchClassificationSchema.Options#1 hash: 9c8ceda376c91b6c -->

```csharp
// ArcGIS: portal.fetchClassificationSchema().
string? schema = await portal.FetchClassificationSchema();
```

## Query the items the signed-in user owns

<!-- key: dymaptic.GeoBlazor.Components.Portal#parameter:QueryItems.Options#1 hash: 7ba2bfd87a94559b -->

```csharp
await portal.Load();

// ArcGIS builds the same query params object as a plain object.
var queryParams = new PortalQueryParams(
    Query: $"owner:{portal.User?.Username}",
    SortField: PortalGroupSortField.NumViews,
    SortOrder: PortalQuerySortOrder.Desc,
    Num: 20);

PortalQueryResult? results = await portal.QueryItems(queryParams);
```

## Find a user and their folders

<!-- key: dymaptic.GeoBlazor.Components.Portal#parameter:QueryUsers.Options#1 hash: 2e089efb7d703abd -->

```csharp
await portal.Load();

// ArcGIS: portal.queryUsers({ query: "username:" + portal.user.username }).
PortalQueryResult? queryResults = await portal.QueryUsers(
    new PortalQueryParams(Query: $"username:{portal.User?.Username}"));

PortalUser? user = queryResults?.Results?.OfType<PortalUser>().FirstOrDefault();
PortalFolder[]? folders = await user!.FetchFolders();
```

## Portal helper services

<!-- key: dymaptic.GeoBlazor.Components.Portal#property:HelperServices#1 hash: d41e97aa310b6a9f -->

```csharp
// The portal's helper services are set once the portal loads.
var portal = new Portal(url: "YOUR_PORTAL_URL");
await portal.Load();

HelperServices? helperServices = portal.HelperServices;
```
