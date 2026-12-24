## Continuous color ramp inside a multipart ramp

<!-- key: dymaptic.GeoBlazor.Components.CIMLinearContinuousColorRamp#class:CIMLinearContinuousColorRamp#1 hash: 5b105735cfa15648 -->

```csharp
// ArcGIS: a CIMMultipartColorRamp holding one CIMLinearContinuousColorRamp, with weights: [1].
var colorRamp = new CIMMultipartColorRamp
{
    ColorRamps =
    [
        new CIMLinearContinuousColorRamp
        {
            FromColor = [255, 255, 255, 255], // white
            ToColor = [190, 232, 255, 255]    // light blue
        }
    ],
    Weights = [1]
};
```
