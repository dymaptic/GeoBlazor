## Show a sublayer's parents

<!-- key: dymaptic.GeoBlazor.Interfaces.IWMSSublayerParent#class:IWMSSublayerParent#1 hash: e2f764c07addc549 -->

```csharp
WMSLayer wmsLayer = new(url: "https://geo.weather.gc.ca/geomet");
await wmsLayer.Load();

// ArcGIS walks sublayer.parent to make every ancestor visible as well. GeoBlazor's WMSSublayer exposes no
// Parent member, so the named sublayer is made visible on its own.
WMSSublayer? sublayer = await wmsLayer.FindSublayerByName("RADAR_1KM_RDBR");

if (sublayer is not null)
{
    sublayer.Visible = true;
}
```
