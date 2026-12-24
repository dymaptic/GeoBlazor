## Access WMS sublayer dimensions

<!-- key: dymaptic.GeoBlazor.Components.WMSSublayer#property:Dimensions#1 hash: a97131ae4cd86068 -->

```csharp
var layer = new WMSLayer(
    url: "https://public-wms.met.no/verportal/verportal.map?request=GetCapabilities&service=WMS&version=1.3.0"
);
await layer.Load();

// Find the precipitation sublayer by name.
WMSSublayer? precipitation = await layer.FindSublayerByName("precipitation_3h_global");

if (precipitation is not null)
{
    await layer.SetSublayers([precipitation]);
    
    // Access the dimensions collection.
    IReadOnlyList<IWMSLayerDimension>? dimensions = await precipitation.GetDimensions();
}
```
