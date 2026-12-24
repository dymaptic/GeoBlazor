## GeoRSS refresh interval

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoRSSLayer#property:RefreshInterval#1 hash: 7c38acbf5f5d866d -->

```razor
@* The feed is re-read every minute; ArcGIS sets layer.refreshInterval = 1 the same way. *@
<GeoRSSLayer Url="https://www.arcgis.com/home/item.html?id=feeds" RefreshInterval="1" />
```
