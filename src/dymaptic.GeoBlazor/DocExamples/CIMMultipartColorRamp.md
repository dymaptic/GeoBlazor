## Multipart color ramp

<!-- key: dymaptic.GeoBlazor.Components.CIMMultipartColorRamp#class:CIMMultipartColorRamp#1 hash: 09a254bb0049c19e -->

```csharp
// Two continuous ramps blended by weight: 30 percent of the first, 70 percent of the second.
var colorRamp = new CIMMultipartColorRamp
{
    ColorRamps =
    [
        new CIMLinearContinuousColorRamp
        {
            FromColor = [0, 76, 115, 255],
            ToColor = [0, 132, 168, 255]
        },
        new CIMLinearContinuousColorRamp
        {
            FromColor = [0, 132, 168, 255],
            ToColor = [255, 255, 255, 255]
        }
    ],
    Weights = [0.3, 0.7]
};
```
