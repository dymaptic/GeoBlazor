## Bind geometry quantization on a graph query

<!-- key: dymaptic.GeoBlazor.Model.InputQuantizationParameters#class:InputQuantizationParameters#1 hash: 50bf9323b4334267 -->

```csharp
// ArcGIS: KnowledgeGraphModule.executeQueryStreaming(kg, { openCypherQuery, bindParameters,
// inputQuantizationParameters }). GeoBlazor: the same settings sit on a GraphQueryStreaming record, where the
// quantization applies to the bind geometries. Graph execution itself is not wrapped yet.
var inputQuantizationParameters = new InputQuantizationParameters
{
    XyResolution = 0.003,
    XFalseOrigin = 25,
    YFalseOrigin = 25,
    ZResolution = 1,
    ZFalseOrigin = 1,
    MResolution = 1,
    MFalseOrigin = 1
};

var query = new GraphQueryStreaming(
    OpenCypherQuery: "MATCH (n) WHERE esri.graph.ST_Intersects($param_filter_geom, n.geometry) RETURN n",
    BindGeometryQuantizationParameters: inputQuantizationParameters);
```
