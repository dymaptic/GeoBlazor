## Predominant crop fields

<!-- key: dymaptic.GeoBlazor.Model.PredominanceFieldInfo#class:PredominanceFieldInfo#1 hash: 2caa85f6237c6e0b -->

```csharp
// ArcGIS: predominanceRendererCreator.createRenderer({ fields, includeOpacityInfo }).
// GeoBlazor: the same values on PredominanceRendererParameters; the creator step has no counterpart.
var parameters = new PredominanceRendererParameters
{
    Layer = featureLayer,
    Fields =
    [
        new PredominanceFieldInfo("M217_07", "Vegetables"),
        new PredominanceFieldInfo("M188_07", "Cotton"),
        new PredominanceFieldInfo("M172_07", "Wheat"),
        new PredominanceFieldInfo("M193_07", "Soybeans"),
        new PredominanceFieldInfo("M163_07", "Corn")
    ],
    IncludeOpacityVariable = true
};
```
