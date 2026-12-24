## Layer definitions

<!-- key: dymaptic.GeoBlazor.Model.ImageParameters#property:LayerDefinitions#1 hash: 2649ba197a36c943 -->

```csharp
// ArcGIS: a sparse array whose index is the sublayer id. GeoBlazor: LayerDefinitions is a flat
// collection aligned to sublayer order, so pad the layers you do not filter with an empty string.
var imageParameters = new ImageParameters
{
    LayerDefinitions =
    [
        "",
        "",
        "",
        "STATE_NAME='Kansas' and POP2007>25000",
        "STATE_NAME='Kansas' and POP2007>25000",
        "STATE_NAME='Kansas'"
    ]
};

// A JobInfo hands the parameters to the export task the same way.
ParameterValue? image = await jobInfo.FetchResultImage("resultName", imageParameters);
```

## Layer IDs and layer option

<!-- key: dymaptic.GeoBlazor.Model.ImageParameters#property:LayerIds#1 hash: 7ae4a1da92cf7fd2 -->

```csharp
// ArcGIS sets layerIds and layerOption on an empty instance. GeoBlazor takes both at construction.
var imageParameters = new ImageParameters
{
    LayerIds = [3, 4, 5],
    LayerOption = ImageParametersLayerOption.Show
};
```

## Which layers the exported image shows

<!-- key: dymaptic.GeoBlazor.Model.ImageParameters#property:LayerOption#1 hash: 51fd96acad4fd7eb -->

```csharp
// ArcGIS: imageParams.layerOption = "show". GeoBlazor takes the same choice as an enum.
ImageParameters imageParams = new() { LayerOption = ImageParametersLayerOption.Show };
```

## The image format

<!-- key: dymaptic.GeoBlazor.Model.ImageParameters#property:Format#1 hash: 8d0e1bb98d9e6430 -->

```csharp
// ArcGIS: imageParams.format = "jpg". GeoBlazor takes the same format as an enum.
ImageParameters imageParams = new() { Format = ImageParametersFormat.Jpg };
```
