## Add a resource to a portal item

<!-- key: dymaptic.GeoBlazor.Components.PortalItem#parameter:AddResource.Options#1 hash: 92d5e5efee14377b -->

```csharp
// ArcGIS passes a Blob as the resource content. GeoBlazor takes a stream of the same bytes.
var resource = new PortalItemResource(Path: "definitions/world.json");

byte[] bytes = JsonSerializer.SerializeToUtf8Bytes(new { type = "world", description = "A world definition" });
using var content = new MemoryStream(bytes);

PortalItemResource? added = await portalItem.AddResource(resource, content);
string? url = added?.Url;
```

## Fetch related items

<!-- key: dymaptic.GeoBlazor.Components.PortalItem#parameter:FetchRelatedItems.Options#1 hash: d578909ec4ecf797 -->

```csharp
// ArcGIS: portalItem.fetchRelatedItems({ relationshipType: "Service2Data" }).
PortalItem[]? related = await portalItem.FetchRelatedItems("Service2Data");
```

## Fetch the item's resources

<!-- key: dymaptic.GeoBlazor.Components.PortalItem#parameter:FetchResources.Options#1 hash: dad6100cfe2e1028 -->

```csharp
// ArcGIS: portalItem.fetchResources(), which pages by start index.
FetchResourcesResult? result = await portalItem.FetchResources();

double? nextStart = result?.NextStart;
```

## Portal item with an API key

<!-- key: dymaptic.GeoBlazor.Components.PortalItem#property:ApiKey#1 hash: 9cb2c4807e98c240 -->

```csharp
// ArcGIS: new PortalItem({ id, apiKey }), for a secure item configured with API key access.
var portalItem = new PortalItem(
    portalItemId: "caa9bd9da1f4487cb4989824053bb847",
    apiKey: "APIKEY");
```

## Build a layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.PortalItem#property:IsLayer#1 hash: cbf722ace3d370cc -->

```csharp
// ArcGIS checks item.isLayer before calling Layer.fromPortalItem. In GeoBlazor the layer is a
// component that takes the portal item as its child.
bool? isLayer = portalItem.IsLayer;
```

## Portal item by id

<!-- key: dymaptic.GeoBlazor.Components.PortalItem#property:PortalItemId#1 hash: ddca8672ee828912 -->

```razor
@* The id is the one in the item's home page URL, ?id=d7892b3c13b44391992ecd42bfa92d01. *@
<FeatureLayer>
    <PortalItem PortalItemId="d7892b3c13b44391992ecd42bfa92d01" />
</FeatureLayer>
```
