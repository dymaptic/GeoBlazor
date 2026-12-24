## Colormap from a generated color list

<!-- key: dymaptic.GeoBlazor.Components.Renderers.RasterColormapRenderer#parameter:CreateFromColormap.Colormap#1 hash: 3568f6992feb2c16 -->

```csharp
// ArcGIS builds one RGB entry per pixel value and calls createFromColormap. GeoBlazor takes the same
// value-to-color pairs as ColormapInfos: values under 200 are pink, 200 to 250 are light blue.
List<ColormapInfo> colors = [];

for (int i = 0; i <= 250; i++)
{
    colors.Add(i < 200
        ? new ColormapInfo(Value: i, Color: new MapColor(i, 250, 0, 128))
        : new ColormapInfo(Value: i, Color: new MapColor(i, 0, 128, 250)));
}

RasterColormapRenderer renderer = new() { ColormapInfos = colors };
```
