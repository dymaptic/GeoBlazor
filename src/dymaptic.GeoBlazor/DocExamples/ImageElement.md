## Image element placed by an extent and rotation

<!-- key: dymaptic.GeoBlazor.Components.ImageElement#class:ImageElement#1 hash: 0ebe8dd4dd5a5fe7 -->

```csharp
// ArcGIS autocasts the nested objects; GeoBlazor builds the same tree, with the image
// URL converted to an ImageElementImage and the extent placed in a georeference.
var imageElement = new ImageElement(
    image: "https://arcgis.github.io/arcgis-samples-javascript/sample-data/media-layer/neworleans1891.png",
    georeference: new ExtentAndRotationGeoreference(
        Extent: new Extent(
            xmax: -10006982.870152846,
            xmin: -10047456.27662979,
            ymax: 3514468.91365495,
            ymin: 3486722.2723874687,
            spatialReference: new SpatialReference(wkid: 102100))));
```

## Animate an image element

<!-- key: dymaptic.GeoBlazor.Components.ImageElement#property:AnimationOptions#1 hash: 1ef2800f9a40398b -->

```csharp
// ArcGIS: imageElement.animationOptions = { playing: true, duration: 10, … }.
// GeoBlazor takes the same record and has an awaited setter for it.
await imageElement.SetAnimationOptions(new AnimationOptions(
    Playing: true,
    Duration: 10,
    RepeatType: RepeatType.Loop,
    RepeatDelay: 0));
```

## Image element georeferenced by its corners

<!-- key: dymaptic.GeoBlazor.Components.ImageElement#property:Image#1 hash: bf9549567e60026b -->

```csharp
// ArcGIS autocasts an extent to a CornersGeoreference; GeoBlazor takes the four corners.
var stHelen = new ImageElement(
    image: "https://ubatsukh.github.io/arcgis-js-api-demos/data/nasa/mount_st_helens.jpeg",
    georeference: new CornersGeoreference(
        TopLeft: new Point(x: -13659744.009977184, y: 5858405.227033072),
        TopRight: new Point(x: -13544247.66023844, y: 5858405.227033072),
        BottomLeft: new Point(x: -13659744.009977184, y: 5767445.163373847),
        BottomRight: new Point(x: -13544247.66023844, y: 5767445.163373847)));
```

## Image element from raw pixel data

<!-- key: dymaptic.GeoBlazor.Components.ImageElement#property:Image#2 hash: 98465f3518555c3b -->

```csharp
// ArcGIS builds a Uint8ClampedArray and an ImageData object; GeoBlazor takes the bytes,
// the dimensions and the color space in the ImageData record.
var pixels = new byte[40_000];

for (int i = 0; i < pixels.Length; i += 4)
{
    pixels[i] = 0;       // R
    pixels[i + 1] = 190; // G
    pixels[i + 2] = 0;   // B
    pixels[i + 3] = 255; // A
}

var imageData = new ImageData(Data: pixels, ColorSpace: "srgb", Height: 200, Width: 200);

var imageDataElement = new ImageElement(image: imageData, georeference: _georeference);
```

## Image element from a canvas

<!-- key: dymaptic.GeoBlazor.Components.ImageElement#property:Image#3 hash: 55c26045e01156b6 -->

```razor
@* ArcGIS paints a canvas in the DOM and hands it to the image element. In Blazor the canvas
   is markup, and the element takes an ElementReference to it. *@
<canvas @ref="_canvas" width="200" height="200"></canvas>

@code {
    private ElementReference _canvas;

    private ImageElement BuildCanvasElement()
    {
        // The canvas is painted by the browser; the image element just points at it.
        return new ImageElement(image: _canvas, georeference: _georeference);
    }
}
```
