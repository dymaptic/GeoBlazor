## WFS capabilities and a layer from them

<!-- key: dymaptic.GeoBlazor.Components.Logic.WfsUtils#parameter:GetCapabilities.Options#1 hash: 211a55591b10a180 -->

```csharp
// ArcGIS: wfsUtils.getCapabilities(url) then getWFSLayerInfo(capabilities, name).
WFSCapabilities? capabilities = await wfsUtils.GetCapabilities(url);
WFSLayerInfo? layerInfo = await wfsUtils.GetWFSLayerInfo(capabilities, "layer");

// GeoBlazor names the same service on the layer itself, with the type name from the capabilities.
WFSLayer layer = new WFSLayer(url: url, name: layerInfo?.Name, namespaceUri: layerInfo?.NamespaceUri);
```
