## Elevation layer on the ground

<!-- key: dymaptic.GeoBlazor.Components.Layers.ElevationLayer#class:ElevationLayer#1 hash: c96cc548e1c48096 -->

```csharp
// A custom elevation service belongs on the ground, not in the map's layers.
var elevationLayer = new ElevationLayer
{
    Url = "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Elevation/MtBaldy_Elevation/ImageServer"
};

// ArcGIS: map.ground.layers.add(elevLyr). GeoBlazor's Ground takes the same collection.
var ground = new Ground { Layers = [elevationLayer] };
```

## Query elevation at points

<!-- key: dymaptic.GeoBlazor.Components.Layers.ElevationLayer#parameter:QueryElevation.Options#1 hash: d98fad5bf3087e99 -->

```csharp
var layer = new ElevationLayer(
    url: "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer");

// Five points across a ridge of Mount Everest.
var ridge = new Multipoint
{
    Points =
    [
        new Point(longitude: 86.9252, latitude: 27.9883),
        new Point(longitude: 86.9265, latitude: 27.9894),
        new Point(longitude: 86.9292, latitude: 27.9923),
        new Point(longitude: 86.9324, latitude: 27.9960),
        new Point(longitude: 86.9359, latitude: 27.9992)
    ]
};

// "auto" resolution is the default; returnSampleInfo asks for the ground resolution of each sample.
ElevationQueryResult? result = await layer.QueryElevation(ridge, returnSampleInfo: true);

foreach (ElevationQuerySampleInfo sample in result?.SampleInfo ?? [])
{
    Console.WriteLine($"{Math.Round(sample.DemResolution)} meter resolution");
}
```
