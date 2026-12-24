## Video source

<!-- key: dymaptic.GeoBlazor.Model.VideoSource#class:VideoSource#1 hash: 4931197855c4c8cd -->

```csharp
// ArcGIS: video: "<url>" on a VideoElement, positioned by a georeference.
// GeoBlazor: VideoSource is the video half of that element and holds either a url or a reference to a <video>
// tag. Both arms are named parameters, so the url arm cannot be passed positionally.
VideoSource video = new(
    videoSourceString:
    "https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/videos/hurricanes_aerosol-aug.mp4");
```
