## Flow renderer parameters

<!-- key: dymaptic.GeoBlazor.Model.FlowRendererParameters#class:FlowRendererParameters#1 hash: 6074d58f9bdbefee -->

```csharp
// ArcGIS: flowRendererCreator.createRenderer({ layer, view, theme: "wave-front", flowRepresentation: "flow-to" })
// GeoBlazor has no flow-renderer creator, so no single call turns these inputs into a renderer; the record
// below is the same input set, and the renderer itself is built directly on the layer.
var rasterLayer = new ImageryTileLayer(
    "https://tiledimageservices.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/NLCDLandCover2001/ImageServer");

var parameters = new FlowRendererParameters(
    Layer: rasterLayer,
    RasterFunction: null,
    VariableName: null,
    Theme: FlowTheme.WaveFront,
    FlowRepresentation: RendererFlowRepresentation.FlowTo);
```
